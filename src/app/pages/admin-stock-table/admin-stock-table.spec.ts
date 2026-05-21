import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminStockTable } from './admin-stock-table';

describe('AdminStockTable', () => {
  let component: AdminStockTable;
  let fixture: ComponentFixture<AdminStockTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminStockTable],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminStockTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
