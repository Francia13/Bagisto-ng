import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Product {
  apiURL = 'http://127.0.0.1:8000/api/v1/products';

  constructor(private http: HttpClient) { }

  headers() {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('customer_token');
    const headers: any = { Accept: 'application/json' };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return new HttpHeaders(headers);
  }

  getProducts() {
    return this.http.get<any>(this.apiURL, { headers: this.headers() });
  }

  getProductsByCategory(id: number) {
    return this.http.get<any[]>(
      `http://127.0.0.1:8000/api/category/${id}/products`,
      { headers: this.headers() }
    );
  }

  getProductById(id: number) {
    return this.http.get<any>(
      `http://127.0.0.1:8000/api/v1/products/${id}`,
      { headers: this.headers() }
    );
  }

  getProductStock(productId: number){
    return this.http.get(
      `http://127.0.0.1:8000/api/admin/product-stock/${productId}`
    );
  }
}
