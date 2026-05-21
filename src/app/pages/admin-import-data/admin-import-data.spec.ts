import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminImportData } from './admin-import-data';

describe('AdminImportData', () => {
  let component: AdminImportData;
  let fixture: ComponentFixture<AdminImportData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminImportData],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminImportData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
