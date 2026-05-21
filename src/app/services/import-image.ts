import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ImportImage {

  apiURL =
    'http://127.0.0.1:8000/api/admin/import-images';

  constructor(
    private http: HttpClient
  ) {}

  importZip(file: File) {

    const formData = new FormData();

    formData.append(
      'zip',
      file
    );

    return this.http.post(

      this.apiURL,

      formData

    );

  }

}