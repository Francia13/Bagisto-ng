import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Panier } from '../../services/panier';
import { Wishlist } from '../../services/wishlist';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product: any;
  qty: number = 1;

  constructor(
    private route: ActivatedRoute,
    private products: Product,
    private panier: Panier,
    private wishlistService: Wishlist,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.products.getProductById(id).subscribe(res => {
      // On s'assure de récupérer les données correctement selon la structure de l'API
      this.product = res.data ?? res;
      console.log('Produit chargé :', this.product);
    });
  }

  plusQty() {
    this.qty++;
  }

  moinsQty() {
    if (this.qty > 1) this.qty--;
  }

  ajouterPanier(product: any) {
    const token = localStorage.getItem('customer_token');
    const selectedQty = Number(this.qty || 1);

    // --- CAS : NON CONNECTÉ ---
    if (!token) {
      const pending = JSON.parse(localStorage.getItem('pending_cart') || '[]');
      const pendingCart = Array.isArray(pending) ? pending : [pending];

      const existing = pendingCart.find((item: any) => item.id === product.id);

      if (existing) {
        existing.quantity = Number(existing.quantity || 0) + selectedQty;
      } else {
        pendingCart.push({
          id: product.id,
          sku: product.sku,
          name: product.name || 'Produit sans nom',
          price: product.price || 0,
          quantity: selectedQty
        });
      }

      localStorage.setItem('pending_cart', JSON.stringify(pendingCart));
      alert('Veuillez vous connecter pour finaliser l\'ajout au panier');
      this.router.navigate(['/customer/login']);
      return;
    }

    // --- CAS : CONNECTÉ ---
    // On utilise selectedQty (this.qty) au lieu de 1
    this.panier.ajouterProduit(product, selectedQty);

    alert('Produit ajouté au panier avec succès');
    this.router.navigate(['/panier']);
  }

  addToWishlist(product: any) {
    const token = localStorage.getItem('customer_token');

    if (!token) {
      alert('Veuillez vous connecter pour gérer votre wishlist.');
      this.router.navigate(['/customer/login']);
      return;
    }

    this.wishlistService.addOrRemove(product.id).subscribe({
      next: (res: any) => {
        alert('Wishlist mise à jour ❤️');
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la mise à jour de la wishlist.');
      }
    });
  }

  getDiscount(original: any, promo: any): number {
    const orig = Number(original);
    const disc = Number(promo);
    if (!orig || !disc) return 0;
    return Math.round((1 - disc / orig) * 100);
  }
}