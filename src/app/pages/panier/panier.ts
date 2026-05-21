import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Panier } from '../../services/panier';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})

export class Paniers implements OnInit {

  panier: any[] = [];

  total = 0;

  constructor(private paniers: Panier) {}

  // ngOnInit(): void {

  //   this.loadPanier();

  // }

  ngOnInit(): void {

  this.panier =

    this.paniers
    .getPanierCustomer();

  this.calculeTotal();

}

  /*
  |-----------------------------------
  | LOAD PANIER
  |-----------------------------------
  */

  loadPanier() {

    const allPanier = JSON.parse(

      localStorage.getItem('panier')
      || '[]'

    );

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    this.panier = allPanier.filter(

      (item: any) =>

        item.customer_id ==
        customerId

    );

    console.log(this.panier);

    this.calculeTotal();

  }

  /*
  |-----------------------------------
  | TOTAL
  |-----------------------------------
  */

  calculeTotal() {

    this.total = 0;

    this.panier.forEach(item => {

      this.total +=

        Number(item.price || 0)

        *

        Number(item.quantity || 1);

    });

  }

  /*
  |-----------------------------------
  | DELETE PRODUCT
  |-----------------------------------
  */

  deleteProduit(item: any) {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    const panier = JSON.parse(

      localStorage.getItem('panier')
      || '[]'

    );

    const updated = panier.filter(

      (cartItem: any) =>

        !(

          cartItem.customer_id ==
          customerId

          &&

          cartItem.id ==
          item.id

        )

    );

    localStorage.setItem(

      'panier',

      JSON.stringify(updated)

    );

    this.loadPanier();

  }

  /*
  |-----------------------------------
  | UPDATE QUANTITY
  |-----------------------------------
  */

  update(item: any, quantity: number) {

    if (quantity < 1) {

      quantity = 1;

    }

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    const panier = JSON.parse(

      localStorage.getItem('panier')
      || '[]'

    );

    const updated = panier.map(

      (cartItem: any) => {

        if (

          cartItem.customer_id ==
          customerId

          &&

          cartItem.id ==
          item.id

        ) {

          return {

            ...cartItem,

            quantity: Number(quantity)

          };

        }

        return cartItem;

      }

    );

    localStorage.setItem(

      'panier',

      JSON.stringify(updated)

    );

    this.loadPanier();

  }

  /*
  |-----------------------------------
  | CLEAR CART
  |-----------------------------------
  */

  viderPanier() {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    const panier = JSON.parse(

      localStorage.getItem('panier')
      || '[]'

    );

    const remaining = panier.filter(

      (item: any) =>

        item.customer_id !=
        customerId

    );

    localStorage.setItem(

      'panier',

      JSON.stringify(remaining)

    );

    this.panier = [];

    this.total = 0;

  }

}