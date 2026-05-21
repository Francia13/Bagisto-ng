import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminReset } from './admin-reset';

describe('AdminReset', () => {
  let component: AdminReset;
  let fixture: ComponentFixture<AdminReset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminReset],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminReset);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
