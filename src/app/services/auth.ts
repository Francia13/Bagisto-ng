import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  apiURL =  'http://127.0.0.1:8000/api/v1/admin/login';

  constructor(
    private http: HttpClient
  ){}

  login(data: any){
    return this.http.post(
      this.apiURL, data
    );
  }

  saveToken(token: string){
    localStorage.setItem('admin_token', token);
  }

  logout() {

    localStorage.removeItem(
      'admin_token'
    );

  }

  isLoggedIn() {

    return !!this.getToken();

  }

  getToken(){
    return localStorage.getItem(
      'admin_token'
    );
  }
}
