export type ImportEntityType = 'products' | 'customers' | 'orders';

export type ImportValidationError = {
  type: ImportEntityType;
  row?: number;
  column?: string;
  message: string;
};

const EXPECTED_HEADERS: Record<ImportEntityType, string[]> = {

  products: [
    'type',
    'sku',
    'name',
    'Categorie',
    'prix_vente',
    'prix_achat',
    'prix_promo',
    'stock_initial'
  ],

  customers: [
    'nom',
    'prenom',
    'email',
    'pwd'
  ],

  orders: [
    'date',
    'heure',
    'client',
    'achat',
    'status'
  ]

};

function normalizeHeaderKey(value: unknown): string {
  return String(value ?? '').trim();
}

function getHeadersFromRows(rows: any[]): string[] {
  if (!rows?.length) {
    return [];
  }
  return Object.keys(rows[0] ?? {})
    .map(normalizeHeaderKey)
    .filter(Boolean);
}

function isValidDDMMYYYY(value: unknown): boolean {
  if (value === null || value === undefined || value === '') {
    return false;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    const excelEpoch = new Date(Date.UTC(1899, 11, 30));
    const ms = value * 24 * 60 * 60 * 1000;
    const d = new Date(excelEpoch.getTime() + ms);
    return d.getUTCFullYear() >= 1900 && d.getUTCFullYear() <= 3000;
  }

  const s = String(value).trim();
  const m = /^\d{2}\/\d{2}\/\d{4}$/.exec(s);
  if (!m) {
    return false;
  }

  const [dd, mm, yyyy] = s.split('/').map(Number);
  const date = new Date(yyyy, mm - 1, dd);

  return (
    date.getFullYear() === yyyy &&
    date.getMonth() === mm - 1 &&
    date.getDate() === dd
  );
}

function parsePositiveNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const n =
    typeof value === 'number'
      ? value
      : Number(String(value).trim().replace(',', '.'));

  if (Number.isNaN(n)) {
    return null;
  }

  return n;
}

export function validateImportPayload(payload: {
  products?: any[];
  customers?: any[];
  orders?: any[];
}): ImportValidationError[] {

  const errors: ImportValidationError[] = [];

  // ✅ CORRECTION : cast inline sur le tableau
  (['products', 'customers', 'orders'] as ImportEntityType[]).forEach((type: ImportEntityType) => {

    const rows = payload[type] ?? [];
    const expected = EXPECTED_HEADERS[type];
    const headers = getHeadersFromRows(rows);

    const normalizedHeaders = headers.map(normalizeHeaderKey);
    const normalizedExpected = expected.map(normalizeHeaderKey);

    const sameLength = normalizedHeaders.length === normalizedExpected.length;

    const headerSetMatches =
      // ✅ CORRECTION : (h: string) => explicite
      normalizedHeaders.every((h: string) => normalizedExpected.includes(h)) &&
      normalizedExpected.every((h: string) => normalizedHeaders.includes(h));

    if (!sameLength || !headerSetMatches) {

      errors.push({
        type,
        message: 'Nom de colonne non conforme',
        column: 'headers'
      });

      // ✅ CORRECTION : (h: string) => explicite
      const missing = normalizedExpected.filter(
        (h: string) => !normalizedHeaders.includes(h)
      );

      const extra = normalizedHeaders.filter(
        (h: string) => !normalizedExpected.includes(h)
      );

      if (missing.length) {
        errors.push({
          type,
          message: `Colonnes manquantes: ${missing.join(', ')}`
        });
      }

      if (extra.length) {
        errors.push({
          type,
          message: `Colonnes en trop: ${extra.join(', ')}`
        });
      }

      return;
    }

    if (type === 'orders') {
      // ✅ CORRECTION : (row: any, idx: number) => explicite
      rows.forEach((row: any, idx: number) => {
        const rowNumber = idx + 2;

        if (!isValidDDMMYYYY(row?.['date'])) {
          errors.push({
            type,
            row: rowNumber,
            column: 'date',
            message: 'format de date différente de DD/MM/YYYY'
          });
        }
      });
    }

    if (type === 'products') {
      const amountColumns = [
        'prix_vente',
        'prix_achat',
        'prix_promo',
        'stock_initial'
      ];

      // ✅ CORRECTION : (row: any, idx: number) => explicite
      rows.forEach((row: any, idx: number) => {
        const rowNumber = idx + 2;

        amountColumns.forEach((col: string) => {
          const raw = row?.[col];

          if (raw === '' || raw === null || raw === undefined) {
            return;
          }

          const n = parsePositiveNumber(raw);

          if (n === null || Number.isNaN(n)) {
            errors.push({
              type,
              row: rowNumber,
              column: col,
              message: 'nombre invalide'
            });
            return;
          }

          if (n < 0) {
            errors.push({
              type,
              row: rowNumber,
              column: col,
              message: 'montant négatif interdit'
            });
          }
        });
      });
    }
  });

  return errors;
}