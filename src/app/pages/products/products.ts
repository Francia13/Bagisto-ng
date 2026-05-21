import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Product } from '../../services/product';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any[] = [];

  constructor(private product: Product) { }

  ngOnInit() {
    this.product.getProducts().subscribe({
      next: (data: any) => {
        console.log(data);
        this.products = data.data;
      },
      error: (error: any) => {
        console.log(error);
      },
    });
  }
}
