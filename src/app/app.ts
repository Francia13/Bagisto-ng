import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
// import { Product } from './services/product';
// import { Category } from './services/category';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Bagisto-ng');

  // products: any;
  // categories: any;

  // constructor(private category: Category) {

  // }

  // ngOnInit(): void {
  //   this.category.getCategories().subscribe({
  //     next: (data: any) => {
  //       // console.log(data);
  //       this.categories = data;
  //     },
  //     error: (error: any) => {
  //       console.log(error);
  //     },
  //   });
}
