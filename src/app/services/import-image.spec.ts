import { TestBed } from '@angular/core/testing';

import { ImportImage } from './import-image';

describe('ImportImage', () => {
  let service: ImportImage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImportImage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
