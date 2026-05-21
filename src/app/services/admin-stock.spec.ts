// import { TestBed } from '@angular/core/testing';

// import { AdminStock } from './admin-stock';

// describe('AdminStock', () => {
//   let service: AdminStock;

//   beforeEach(() => {
//     TestBed.configureTestingModule({});
//     service = TestBed.inject(AdminStock);
//   });

//   it('should be created', () => {
//     expect(service).toBeTruthy();
//   });
// });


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