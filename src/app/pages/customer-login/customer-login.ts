import { Component } from '@angular/core';

import { Customer } from '../../services/customer';
import { Panier } from '../../services/panier';

import { Router } from '@angular/router';


import { CommonModule }
  from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({

  selector: 'app-customer-login',

  standalone: true,

  imports: [

    FormsModule,

    CommonModule

  ],

  templateUrl:
    './customer-login.html',

  styleUrl:
    './customer-login.css',

})

export class CustomerLogin {

  form = {

    email: '',

    password: '',

    device_name: 'Angular'

  };

  constructor(

    private customer: Customer,

    private panier: Panier,

    private router: Router

  ) { }

  login() {

    this.customer
      .login(this.form)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          /*
          |--------------------------------
          | SAVE TOKEN & CUSTOMER ID
          |--------------------------------
          */

          const token = res.token || res.data?.token;

          if (token) {
            // localStorage.setItem(

            //   'customer_token',

            //   token

            // );
            localStorage.setItem('token', token);
            localStorage.setItem('customer_token', token);
          }

          localStorage.setItem(

            'customer_id',

            res.data?.id || localStorage.getItem('customer_id') || ''

          );

          /*
          |--------------------------------
          | CHECK PENDING CART
          |--------------------------------
          */

          const pendingCart =

            localStorage.getItem(
              'pending_cart'
            );

          /*
          |--------------------------------
          | AUTO ADD TO CART
          |--------------------------------
          */

          if (pendingCart) {

            const cartItems = JSON.parse(pendingCart);
            const pendingItems = Array.isArray(cartItems) ? cartItems : [cartItems];

            pendingItems.forEach((item: any) => {
              const productId =
                item.product_id ||
                item['product id'] ||
                item.id;

              const quantity =
                Number(item.quantity || item.qty || 1);

              if (!productId) {
                console.error('pending_cart data missing product_id', item);
                return;
              }

              this.panier.ajouterProduit(
                {
                  id: productId,
                  sku: item.sku,
                  name: item.name,
                  price: item.price
                },
                quantity
              );
            });

            localStorage.removeItem(
              'pending_cart'
            );
            alert(
              'Connexion réussie, produit(s) ajouté(s) au panier'
            );
            this.router.navigate([
              '/panier'
            ]);

          }

          /*
          |--------------------------------
          | NO PENDING CART
          |--------------------------------
          */

          else {

            alert(
              'Connexion réussie'
            );

            this.router.navigate([
              '/panier'
            ]);

          }

        },

        error: (err: any) => {

          console.log(err);

          alert(
            'Erreur connexion'
          );

        }

      });

  }

  // private syncLocalPanier(product: any, quantity: number) {
  //   const customerId = localStorage.getItem('customer_id');
  //   const panier = JSON.parse(localStorage.getItem('panier') || '[]');
  //   const productId = product.product_id;

  //   const existing = panier.find(
  //     (item: any) =>
  //       item.customer_id === customerId &&
  //       item.product_id === productId
  //   );

  //   if (existing) {
  //     existing.quantity = Number(existing.quantity || 0) + quantity;
  //   } else {
  //     panier.push({
  //       customer_id: customerId,
  //       product_id: productId,
  //       quantity,
  //     });
  //   }

  //   localStorage.setItem('panier', JSON.stringify(panier));
  // }

  syncLocalPanier(product: any, quantity: number) {

    /*
    |------------------------------
    | GET PANIER
    |------------------------------
    */

    const panier = JSON.parse(

      localStorage.getItem('panier')
      || '[]'

    );

    /*
    |------------------------------
    | CUSTOMER ID
    |------------------------------
    */

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    /*
    |------------------------------
    | CHECK EXIST
    |------------------------------
    */

    const existing = panier.find(

      (item: any) =>

        item.id == product.id

        &&

        item.customer_id ==
        customerId

    );

    /*
    |------------------------------
    | UPDATE QTY
    |------------------------------
    */

    if (existing) {

      existing.quantity +=
        Number(quantity);

    }

    /*
    |------------------------------
    | ADD PRODUCT
    |------------------------------
    */

    else {

      panier.push({

        id: product.id,

        name: product.name,

        price: product.price,

        quantity: Number(quantity),

        customer_id: customerId

      });

    }

    /*
    |------------------------------
    | SAVE
    |------------------------------
    */

    localStorage.setItem(

      'panier',

      JSON.stringify(panier)

    );

    console.log(panier);

  }

  logout() {

    this.customer.logout().subscribe({

      next: (res) => {

        console.log(res);

        localStorage.removeItem(
          'customer_token'
        );

        alert(
          'Déconnexion réussie'
        );

        this.router.navigate([
          '/customer/login'
        ]);

      },

      error: (err) => {

        console.log(err);

        /*
        |-----------------------------
        | FORCE LOGOUT LOCAL
        |-----------------------------
        */

        localStorage.removeItem(
          'customer_token'
        );

        alert(
          'Déconnexion réussie'
        );

        this.router.navigate([
          '/customer/login'
        ]);

      }

    });

  }

}