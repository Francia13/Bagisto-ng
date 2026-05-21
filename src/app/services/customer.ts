import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  apiURL = 'http://127.0.0.1:8000/api/v1/customer/login';

  constructor(private http: HttpClient) {}


  login(data: any) {
    return this.http.post(this.apiURL, data);
  }

  saveToken(token: string) {
    localStorage.setItem('customer_token', token);
  }

  // logout() {
  //   localStorage.removeItem('customer_token');
  // }

  isLoggedIn() {
    return !!this.getToken();
  }

  getToken() {
    return localStorage.getItem('customer_token');
  }

  register(data: any) {
    return this.http.post('http://127.0.0.1:8000/api/v1/customer/register', data);
  }

  getCustomerById(id: number) {
    return this.http.get<any>(
      `http://127.0.0.1:8000/customer/${id}`
    );
  }

  logout() {

  return this.http.post(

    'http://127.0.0.1:8000/api/v1/customer/logout',

    {},

    {

      headers: {

        Authorization:
          `Bearer ${localStorage.getItem('customer_token')}`,

        Accept: 'application/json'

      }

    }

  );

}

}
