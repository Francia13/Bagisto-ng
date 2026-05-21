import { TestBed } from '@angular/core/testing';

import { AdminStockTable } from './admin-stock-table';

describe('AdminStockTable', () => {
  let service: AdminStockTable;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminStockTable);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
