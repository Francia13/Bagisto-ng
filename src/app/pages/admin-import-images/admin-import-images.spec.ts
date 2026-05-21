import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminImportImages } from './admin-import-images';

describe('AdminImportImages', () => {
  let component: AdminImportImages;
  let fixture: ComponentFixture<AdminImportImages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminImportImages],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminImportImages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
