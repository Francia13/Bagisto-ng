import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({

  providedIn: 'root'

})

export class AdminStock {

  apiURL =

    'http://127.0.0.1:8000/api/admin';

  constructor(

    private http: HttpClient

  ) {}

  addStock(

    product_id: number,

    qty: number

  ) {

    return this.http.post(

      `${this.apiURL}/add-stock`,

      {

        product_id,

        qty

      }

    );

  }

}