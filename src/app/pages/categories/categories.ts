import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Category } from '../../services/category';
import { Product } from '../../services/product';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  categories: any[] = [];
  // products: any[] = [];
  // selectedCategory: number | null = null;

  constructor(
    private category: Category,
    // private product: Product
  ) { }

  ngOnInit(): void {
    this.category.getCategories().subscribe(res => {
      this.categories = res.data;
    })
  }
  // loadProducts(id: number) {
  //   this.selectedCategory = id;
  //   this.product.getProductsByCategory(id).subscribe(data => {
  //     this.products = data;
  //   })
  // }
}
