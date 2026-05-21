import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Panier } from '../../services/panier';
import { Wishlist } from '../../services/wishlist';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [

    CommonModule,

    FormsModule,

    RouterLink

  ],

  templateUrl: './category-products.html',

  styleUrl: './category-products.css',

})

export class CategoryProducts implements OnInit {

  products: any[] = [];

  categoryId!: number;

  constructor(

    private route: ActivatedRoute,

    private product: Product,

    private panier: Panier,

    private router: Router,

    private wishlists: Wishlist

  ) { }

  /*
  |-----------------------------------
  | INIT
  |-----------------------------------
  */

  ngOnInit(): void {

    this.categoryId = Number(

      this.route
        .snapshot
        .paramMap
        .get('id')

    );

    this.loadProducts();

  }

  /*
  |-----------------------------------
  | HEADERS
  |-----------------------------------
  */

  getHeaders() {

    const token =

      localStorage.getItem(
        'customer_token'
      );

    return new HttpHeaders({

      Authorization:
        `Bearer ${token}`,

      Accept:
        'application/json'

    });

  }

  /*
  |-----------------------------------
  | LOAD PRODUCTS
  |-----------------------------------
  */

  // loadProducts() {

  //   this.product

  //     .getProductsByCategory(
  //       this.categoryId
  //     )

  //     .subscribe((data: any) => {

  //       console.log('Raw category products response', data);

  //       const payload = data as any;
  //       const items = Array.isArray(payload)
  //         ? payload
  //         : payload?.data ?? payload;

  //       this.products = (Array.isArray(items) ? items : []).map((product: any) => {

  //         console.log('Raw product from category list', product);

  //         return {
  //           ...product,
  //           stock: 0,
  //           quantity: 1,
  //           isInWishlist: false
  //         };

  //       });

  //       this.products.forEach(product => this.loadProductStock(product));

  //       console.log('Category products loaded', this.products);

  //       this.markWishlistStatus();

  //     });

  // }

  loadProducts() {

  this.product

    .getProductsByCategory(
      this.categoryId
    )

    .subscribe({

      next: (data: any) => {

        console.log(
          'Raw category products response',
          data
        );

        /*
        |--------------------------------
        | EXTRACT PRODUCTS
        |--------------------------------
        */

        const items =

          Array.isArray(data)

            ? data

            : (data?.data ?? []);

        /*
        |--------------------------------
        | FORMAT PRODUCTS
        |--------------------------------
        */

        this.products = items.map(

          (product: any) => {

            console.log(

              'Raw product from category list',

              product

            );

            /*
            |--------------------------------
            | IMAGE PATH
            |--------------------------------
            */

            const imagePath =

              product.base_image?.medium_image_url

              ||

              product.images?.[0]?.medium_image_url

              ||

              product.path

              ||

              null;

            /*
            |--------------------------------
            | RETURN PRODUCT
            |--------------------------------
            */

            return {

              ...product,

              /*
              |--------------------------------
              | COMPLETE IMAGE URL
              |--------------------------------
              */

              path:

                imagePath

                  ?

                  (

                    imagePath.startsWith('http')

                      ? imagePath

                      : `http://127.0.0.1:8000/storage/${imagePath}`

                  )

                  :

                  null,

              /*
              |--------------------------------
              | DEFAULT STOCK
              |--------------------------------
              */

              stock: 0,

              /*
              |--------------------------------
              | CUSTOMER QTY
              |--------------------------------
              */

              quantity: 1,

              /*
              |--------------------------------
              | WISHLIST
              |--------------------------------
              */

              isInWishlist: false

            };

          }

        );

        console.log(

          'Products formatted',

          this.products

        );

        /*
        |--------------------------------
        | LOAD REAL STOCK
        |--------------------------------
        */

        this.products.forEach(

          (product: any) => {

            this.product

              .getProductStock(
                product.id
              )

              .subscribe({

                next: (res: any) => {

                  console.log(

                    'Product stock detail:',

                    res

                  );

                  product.stock = Number(

                    res.stock || 0

                  );

                },

                error: (err) => {

                  console.log(err);

                  product.stock = 0;

                }

              });

          }

        );

        /*
        |--------------------------------
        | LOAD WISHLIST
        |--------------------------------
        */

        this.markWishlistStatus();

      },

      error: (err) => {

        console.log(err);

      }

    });

}

  loadProductStock(product: any) {
    if (!product?.id) {
      return;
    }

    this.product.getProductById(product.id).subscribe({
      next: (detail: any) => {
        const stock = this.computeStock(detail);
        product.stock = stock;
        console.log(`Product ${product.id} stock detail:`, detail, '=>', stock);
      },
      error: (err) => {
        console.log('Unable to load stock for product', product.id, err);
      }
    });
  }

  computeStock(product: any) {
    if (!product) {
      return 0;
    }

    const candidate = product.stock
      ?? product.quantity
      ?? product.total_qty
      ?? product.available_quantity
      ?? product.inventory_quantity
      ?? product.qty
      ?? product.inventories?.[0]?.qty
      ?? product.inventory?.qty
      ?? product.inventories?.reduce((sum: number, inv: any) => sum + (Number(inv?.qty) || 0), 0)
      ?? 0;

    return Number(candidate) || 0;
  }

  /*
  |-----------------------------------
  | WISHLIST STATUS
  |-----------------------------------
  */

  markWishlistStatus() {

    const token =

      localStorage.getItem(
        'customer_token'
      );

    if (

      !token
      ||
      !this.products.length

    ) {

      return;

    }

    this.wishlists
      .getWishlist()
      .subscribe({

        next: (res: any) => {

          const items =

            res.data?.items
            ||
            res.data
            ||
            [];

          const wishlistIds =

            (
              Array.isArray(items)
                ? items
                : []
            )

              .map(

                (item: any) =>

                  item.id
                  ||
                  item.product_id
                  ||
                  item.product?.id

              )

              .filter(Boolean);

          this.products =

            this.products.map(

              (product: any) => ({

                ...product,

                isInWishlist:

                  wishlistIds.includes(
                    product.id
                  )

              })

            );

        },

        error: () => {

          console.log(
            'Wishlist non chargée'
          );

        }

      });

  }

  /*
  |-----------------------------------
  | PLUS QTY
  |-----------------------------------
  */

  ajouterQty(product: any) {

    if (

      product.quantity
      < product.stock

    ) {

      product.quantity++;

    }

    else {

      alert(
        'Stock insuffisant'
      );

    }

  }

  /*
  |-----------------------------------
  | MINUS QTY
  |-----------------------------------
  */

  reduireQty(product: any) {

    if (

      product.quantity > 1

    ) {

      product.quantity--;

    }

  }

  /*
  |-----------------------------------
  | ADD TO CART
  |-----------------------------------
  */

  ajouterPanier(product: any) {

    /*
    |-------------------------
    | CHECK LOGIN
    |-------------------------
    */

    const token =

      localStorage.getItem(
        'customer_token'
      );

    /*
    |-------------------------
    | NOT CONNECTED
    |-------------------------
    */

    if (!token) {

      const pending = JSON.parse(

        localStorage.getItem(
          'pending_cart'
        )

        || '[]'

      );

      const pendingCart =

        Array.isArray(pending)
          ? pending
          : [pending];

      const quantity = Number(

        product.quantity || 1

      );

      const existing = pendingCart.find(

        (item: any) =>

          item.id === product.id

      );

      if (existing) {

        existing.quantity =

          Number(
            existing.quantity || 0
          )

          + quantity;

      }

      else {

        pendingCart.push({

          id: product.id,

          sku: product.sku,

          name: product.name,

          price: product.price,

          quantity

        });

      }

      localStorage.setItem(

        'pending_cart',

        JSON.stringify(
          pendingCart
        )

      );

      alert(
        'Veuillez vous connecter'
      );

      this.router.navigate([
        '/customer/login'
      ]);

      return;

    }

    /*
    |-------------------------
    | CHECK STOCK
    |-------------------------
    */

    const quantity = Number(

      product.quantity || 1

    );

    if (

      quantity > product.stock

    ) {

      alert(
        'Stock insuffisant'
      );

      return;

    }

    /*
    |-------------------------
    | SAVE LOCAL PANIER
    |-------------------------
    */

    this.syncLocalPanier(

      product,

      quantity

    );

    alert(
      'Produit ajouté au panier'
    );

    this.router.navigate([
      '/panier'
    ]);

  }

  /*
  |-----------------------------------
  | SAVE LOCAL CART
  |-----------------------------------
  */

  private syncLocalPanier(

    product: any,

    quantity: number

  ) {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    const panier = JSON.parse(

      localStorage.getItem(
        'panier'
      )

      || '[]'

    );

    const existing = panier.find(

      (item: any) =>

        item.customer_id
        ===
        customerId

        &&

        item.product_id
        ===
        product.id

    );

    /*
    |-------------------------
    | UPDATE
    |-------------------------
    */

    if (existing) {

      existing.quantity =

        Number(
          existing.quantity || 0
        )

        + quantity;

    }

    /*
    |-------------------------
    | NEW
    |-------------------------
    */

    else {

      panier.push({

        customer_id: customerId,

        product_id: product.id,

        sku: product.sku,

        name: product.name,

        price: product.price,

        path: product.path,

        stock: product.stock,

        quantity

      });

    }

    localStorage.setItem(

      'panier',

      JSON.stringify(
        panier
      )

    );

  }

  /*
  |-----------------------------------
  | WISHLIST
  |-----------------------------------
  */

  wishlist(product: any) {

    const token =

      localStorage.getItem(
        'customer_token'
      );

    if (!token) {

      alert(

        'Veuillez vous connecter pour ajouter un produit à la wishlist.'

      );

      this.router.navigate([
        '/customer/login'
      ]);

      return;

    }

    this.wishlists

      .addOrRemove(product.id)

      .subscribe({

        next: (res: any) => {

          console.log(res);

          product.isInWishlist =

            !product.isInWishlist;

          alert(
            'Wishlist mise à jour'
          );

        },

        error: (err) => {

          console.log(err);

          alert(

            'Impossible de mettre à jour la wishlist.'

          );

        }

      });

  }

}