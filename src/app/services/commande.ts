import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CommandeService {
  // URLs de base
  apiURL = 'http://127.0.0.1:8000/api/v1/customer/checkout';
  cartURL = 'http://127.0.0.1:8000/api/v1/customer/cart';

  constructor(private http: HttpClient) {}

  /**
   * Génère les headers avec le Token et le CSRF
   */
  headers() {
    const token = localStorage.getItem('token');
    const headersConfig: any = {
      'Accept': 'application/json',
    };

    if (token) {
      headersConfig['Authorization'] = `Bearer ${token}`;
    }

    const csrf = this.getCsrfTokenFromCookie();
    if (csrf) {
      headersConfig['X-XSRF-TOKEN'] = csrf;
    }

    return new HttpHeaders(headersConfig);
  }

  private getCsrfTokenFromCookie(): string | null {
    try {
      const name = 'XSRF-TOKEN=';
      const decoded = decodeURIComponent(document.cookie || '');
      const parts = decoded.split(';');
      for (let part of parts) {
        part = part.trim();
        if (part.indexOf(name) === 0) {
          return part.substring(name.length);
        }
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | CHECKOUT METHODS
  |--------------------------------------------------------------------------
  */

  // Cette méthode est CRUCIALE pour transformer le customer_id: NULL en ID réel
  getRemoteCart() {
    return this.http.get(`${this.cartURL}`, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  // Vide le panier distant (pour forcer la recréation avec customer_id correct)
// clearRemoteCart() {
//   return this.http.delete(`${this.cartURL}/empty`, {
//     headers: this.headers(),
//     withCredentials: true
//   });
// }

  saveAddress(data: any) {
    return this.http.post(`${this.apiURL}/save-address`, data, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  saveShipping(data: any) {
    return this.http.post(`${this.apiURL}/save-shipping`, data, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  savePayment(data: any) {
    return this.http.post(`${this.apiURL}/save-payment`, data, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  saveOrder() {
    return this.http.post(`${this.apiURL}/save-order`, {}, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  /*
  |--------------------------------------------------------------------------
  | CART METHODS
  |--------------------------------------------------------------------------
  */

  addCartItem(productId: number, quantity: number) {
  const url = `http://127.0.0.1:8000/api/v1/customer/cart/add/${productId}`;
  const body = { product_id: productId, quantity: quantity };

  return this.http.post(url, body, {
    headers: this.headers(), // <--- TRÈS IMPORTANT
    withCredentials: true 
  });
}

  removeCartItem(cartItemId: number) {
    return this.http.delete(`${this.cartURL}/remove/${cartItemId}`, {
      headers: this.headers(),
      withCredentials: true
    });
  }

  // mergeGuestCart() {
  // return this.http.put(`${this.cartURL}/merge`, {}, {
  //   headers: this.headers(),
  //   withCredentials: true
  // });
}
