import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AdminOrdersService {

  apiURL = 'http://127.0.0.1:8000/api/admin/orders';

  constructor(private http: HttpClient) { }

  headers() {
    const token = localStorage.getItem('admin_token');
    const headers: any = {
      Accept: 'application/json'
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return new HttpHeaders(headers);
  }

  getOrders() {
    return this.http.get(this.apiURL, {
      headers: this.headers()
    });
  }

  shipOrder(id: number) {
    return this.http.post(
      `${this.apiURL}/${id}/ship`,
      {},
      { headers: this.headers() }
    );
  }

  invoiceOrder(id: number) {
    return this.http.post(
      `${this.apiURL}/${id}/invoice`,
      {},
      { headers: this.headers() }
    );
  }

}