import { Component } from '@angular/core';

import * as XLSX from 'xlsx';

import { Import } from '../../services/import';

import {
  validateImportPayload,
  ImportValidationError
} from './import-validation';

import { AdminImportErrorsViewComponent } from './admin-import-errors-view.component';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-import-data',
  standalone: true,
  imports: [
    AdminImportErrorsViewComponent,
    CommonModule
  ],
  templateUrl: './admin-import-data.html',
  styleUrl: './admin-import-data.css',
})

export class AdminImportData {

  products: any[] = [];

  customers: any[] = [];

  orders: any[] = [];

  message = '';

  validationErrors: ImportValidationError[] = [];

  constructor(
    private importService: Import
  ) { }

  /*
  |--------------------------------------------------------------------------
  | RESET STATE
  |--------------------------------------------------------------------------
  */

  private resetState() {

    this.validationErrors = [];

    this.message = '';

  }

  /*
  |--------------------------------------------------------------------------
  | LOAD FILE
  |--------------------------------------------------------------------------
  */

  onFileChange(
    event: any,
    fileNumber: number
  ) {

    this.resetState();

    const file = event.target.files[0];

    if (!file) {

      this.message = 'Aucun fichier';

      return;

    }

    const reader = new FileReader();

    reader.onload = (e: any) => {

      const data = new Uint8Array(
        e.target.result
      );

      /*
      |--------------------------------------------------------------------------
      | READ EXCEL
      |--------------------------------------------------------------------------
      */

      const workbook = XLSX.read(
        data,
        {
          type: 'array'
        }
      );

      const sheetName =
        workbook.SheetNames[0];

      const worksheet =
        workbook.Sheets[sheetName];

      /*
      |--------------------------------------------------------------------------
      | RAW DATA
      |--------------------------------------------------------------------------
      */

      const rawData: any[] =
        XLSX.utils.sheet_to_json(
          worksheet,
          {
            defval: ''
          }
        );

      /*
      |--------------------------------------------------------------------------
      | CLEAN EMPTY COLUMNS
      |--------------------------------------------------------------------------
      */

      const jsonData = rawData.map((row: any) => {

        Object.keys(row).forEach(key => {

          /*
          |--------------------------------------------------------------------------
          | REMOVE __EMPTY COLUMNS
          |--------------------------------------------------------------------------
          */

          if (
            key.startsWith('__EMPTY')
          ) {

            delete row[key];

          }

          /*
          |--------------------------------------------------------------------------
          | CLEAN SPACES IN HEADERS
          |--------------------------------------------------------------------------
          */

          const cleanKey =
            key.trim();

          if (cleanKey !== key) {

            row[cleanKey] = row[key];

            delete row[key];

          }

        });

        return row;

      });

      console.log(
        'JSON CLEAN:',
        jsonData
      );

      /*
      |--------------------------------------------------------------------------
      | FILE 1 = PRODUCTS
      |--------------------------------------------------------------------------
      */

      if (fileNumber === 1) {

        this.products = jsonData;

      }

      /*
      |--------------------------------------------------------------------------
      | FILE 2 = CUSTOMERS
      |--------------------------------------------------------------------------
      */

      if (fileNumber === 2) {

        this.customers = jsonData;

      }

      /*
      |--------------------------------------------------------------------------
      | FILE 3 = ORDERS
      |--------------------------------------------------------------------------
      */

      if (fileNumber === 3) {

        this.orders = jsonData;

      }

      console.log(jsonData);

      this.message =
        `Fichier ${fileNumber} chargé ✔`;

    };

    reader.readAsArrayBuffer(file);

  }

  /*
  |--------------------------------------------------------------------------
  | IMPORT ALL
  |--------------------------------------------------------------------------
  */

  importer() {

    const payload = {

      products: this.products,

      customers: this.customers,

      orders: this.orders

    };

    /*
    |--------------------------------------------------------------------------
    | VALIDATION
    |--------------------------------------------------------------------------
    */

    this.validationErrors =
      validateImportPayload(payload) || [];

    if (
      this.validationErrors.length
    ) {

      this.message =
        `${this.validationErrors.length} erreur(s) détectée(s) ❌`;

      console.log(
        'Validation errors:',
        this.validationErrors
      );

      return;

    }

    console.log(payload);

    /*
    |--------------------------------------------------------------------------
    | SEND TO API
    |--------------------------------------------------------------------------
    */

    this.importService
      .importData(payload)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.message =
            'Importation réussie ✔';

        },

        error: (err) => {

          console.log(err);

          this.message =
            'Erreur importation ❌';

        }

      });

  }

}