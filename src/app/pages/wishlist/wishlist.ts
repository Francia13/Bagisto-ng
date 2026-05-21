import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';

import { Wishlist } from '../../services/wishlist';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class WishlistPage implements OnInit {

  produits: any[] = [];
  message = '';

  constructor(
    private wishlistService: Wishlist,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.loadWishlist();

  }

  loadWishlist() {
    const token = localStorage.getItem('customer_token');

    if (!token) {
      this.message = 'Veuillez vous connecter pour voir votre wishlist.';
      alert(this.message);
      this.router.navigate(['/customer/login']);
      return;
    }

    this.wishlistService
      .getWishlist()
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.produits = res.data?.items || res.data || [];
          if (!this.produits.length) {
            this.message = 'Votre wishlist est vide.';
          } else {
            this.message = '';
          }

        },

        error: (err) => {

          console.log(err);
          this.produits = [];
          this.message = 'Impossible de charger la wishlist. Veuillez réessayer.';

        }

      });

  }

  moveToCart(product: any) {
    if (!product?.id) {
      return;
    }

    this.wishlistService
      .moveToCart(product.id)
      .subscribe({

        next: () => {

          alert(
            'Produit déplacé vers panier ✔'
          );

          this.loadWishlist();

        },

        error: (err) => {
          console.log(err);
          alert('Impossible de déplacer le produit vers le panier.');
        }

      });

  }

}