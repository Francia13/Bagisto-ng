import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Wishlist {

  apiURL =
    'http://127.0.0.1:8000/api/v1/customer/wishlist';

  constructor(
    private http: HttpClient
  ) { }

  headers() {
    const token = localStorage.getItem('customer_token');
    const headers: any = {
      Accept: 'application/json'
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return new HttpHeaders(headers);
  }

  getWishlist() {

    return this.http.get(

      this.apiURL,

      {

        headers: this.headers()

      }

    );

  }

  addOrRemove(productId: number) {

    return this.http.post(

      `${this.apiURL}/${productId}`,

      {},

      {

        headers: this.headers()

      }

    );

  }

  moveToCart(productId: number) {

    return this.http.post(

      `${this.apiURL}/${productId}/move-to-cart`,

      {},

      {

        headers: this.headers()

      }

    );

  }

  clearWishlist() {

    return this.http.delete(

      `${this.apiURL}/all`,

      {

        headers: this.headers()

      }

    );

  }

}