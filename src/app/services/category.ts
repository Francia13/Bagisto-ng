import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Category {
  constructor(private http: HttpClient){}

  getCategories(){
    return this.http.get<any>(
      // 'http://127.0.0.1:8000/api/v1/categories'
      'http://127.0.0.1:8000/api/v1/categories?limit=50'
    )
  }
}
