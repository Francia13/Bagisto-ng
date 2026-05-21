import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminStock } from '../../services/admin-stock';
import { Product } from '../../services/product';
import { Category } from '../../services/category';

@Component({
  selector: 'app-admin-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-stock.html',
  styleUrl: './admin-stock.css',
})
export class AdminStockPage implements OnInit {
  product_id = 0;
  qty = 1;
  message = '';
  loadError = '';
  products: any[] = [];
  rawResponse: any = null;

  constructor(
    private stock: AdminStock,
    private productService: Product,
    private categoryService: Category
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProductsFromCategories() {
    this.loadError = 'Aucun produit global — tentative de fallback par catégorie...';
    this.categoryService.getCategories().subscribe({
      next: (cres: any) => {
        const cats = cres?.data ?? cres;
        const list = Array.isArray(cats) ? cats : [];
        if (!list.length) {
          this.loadError = 'Aucune catégorie trouvée pour le fallback.';
          return;
        }

        let found = false;
        for (const cat of list) {
          if (found) break;
          this.productService.getProductsByCategory(cat.id).subscribe({
            next: (pres: any) => {
              const pdata = pres?.data ?? pres;
              const items = Array.isArray(pdata) ? pdata : (pdata?.items ?? pdata?.products ?? pdata?.data ?? []);
              if (Array.isArray(items) && items.length) {
                found = true;
                this.products = items.map((product: any) => ({
                  ...product,
                  id: product.id ?? product.product_id ?? product.entity_id ?? product.row_id,
                  name: product.name ?? product.product_name ?? product.base_name ?? 'Produit inconnu',
                  sku: product.sku ?? product.product_sku ?? 'N/A'
                }));
                this.rawResponse = items;
                this.loadError = '';
                console.log('Fallback products loaded from category', cat.id, this.products);
              }
            },
            error: (err) => {
              console.log('Erreur chargement produits catégorie', cat.id, err);
            }
          });
        }

        // if none found after a short delay, show message
        setTimeout(() => {
          if (!found) {
            this.loadError = 'Aucun produit trouvé dans les catégories.';
          }
        }, 800);
      },
      error: (err) => {
        console.log('Erreur chargement catégories', err);
        this.loadError = 'Impossible de charger les catégories pour le fallback.';
      }
    });
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (res: any) => {
        this.rawResponse = res;
        console.log('Raw products response', res);
        const data = res?.data ?? res;
        const items = data?.items ?? data?.products ?? data?.data ?? data;
        const rawProducts = Array.isArray(items) ? items : [];
        this.products = rawProducts.map((product: any) => ({
          ...product,
          id: product.id ?? product.product_id ?? product.entity_id ?? product.row_id,
          name: product.name ?? product.product_name ?? product.base_name ?? 'Produit inconnu',
          sku: product.sku ?? product.product_sku ?? 'N/A'
        }));
        console.log('Admin stock products loaded', this.products);
        if (!this.products.length) {
          // fallback: try loading from categories
          this.loadProductsFromCategories();
        }
      },
      error: (err) => {
        console.log(err);
        this.rawResponse = err?.error ?? err;
        if (err?.status === 401 || err?.status === 403) {
          this.loadError = 'Accès refusé. Connectez-vous avec un compte admin pour charger les produits.';
        } else {
          this.loadError = err?.message || 'Impossible de charger les produits depuis Bagisto.';
        }
      }
    });
  }

  ajouterStock() {
    this.stock
      .addStock(
        this.product_id,
        this.qty
      )
      .subscribe({
        next: (res: any) => {
          console.log(res);
          this.message = 'Stock ajouté ✔';
        },
        error: (err) => {
          console.log(err);
          this.message = 'Erreur ajout stock';
        }
      });
  }
}

