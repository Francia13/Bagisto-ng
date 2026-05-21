import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';

@Injectable({

  providedIn: 'root'

})

export class AdminStockTable {

  apiURL =

    'http://127.0.0.1:8000/api/admin';

  constructor(

    private http: HttpClient

  ) {}

  getStocks() {

    return this.http.get(

      `${this.apiURL}/stocks`

    );

  }

  updateStock(

    product_id: number,

    qty: number

  ) {

    return this.http.put(

      `${this.apiURL}/update-stock`,

      {

        product_id,

        qty

      }

    );

  }

}