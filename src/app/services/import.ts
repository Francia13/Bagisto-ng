import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Import {

  apiURL =
    'http://127.0.0.1:8000/api/admin/import-data';

  constructor(
    private http: HttpClient
  ) {}

  headers() {

    return new HttpHeaders({

      Authorization:
        `Bearer ${localStorage.getItem('admin_token')}`,

      Accept: 'application/json'

    });

  }

  importData(data: any) {

    return this.http.post(

      this.apiURL,

      data,

      {

        headers: this.headers()

      }

    );

  }

}