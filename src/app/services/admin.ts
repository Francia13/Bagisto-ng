import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class Admin {

  apiURL =
    'http://127.0.0.1:8000/api/admin/reset-data';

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

  resetData() {

    return this.http.post(

      this.apiURL,

      {},

      {

        headers: this.headers()

      }

    );

  }

}