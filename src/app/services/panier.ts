import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class Panier {

  panierKey = 'panier';

  constructor() { }

  /*
  |-----------------------------------
  | GET PANIER
  |-----------------------------------
  */

  getPanierProduit() {

    const items = localStorage.getItem(
      this.panierKey
    );

    return items
      ? JSON.parse(items)
      : [];

  }

  /*
  |-----------------------------------
  | AJOUTER PRODUIT
  |-----------------------------------
  */

  ajouterProduit(
    product: any,
    qty: number
  ) {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    let items =
      this.getPanierProduit();

    const exist = items.find(

      (item: any) =>

        item.product_id ==
        product.id

        &&

        item.customer_id ==
        customerId

    );

    /*
    |-----------------------------------
    | produit existe
    |-----------------------------------
    */

    if (exist) {

      exist.quantity += qty;

    }

    /*
    |-----------------------------------
    | nouveau produit
    |-----------------------------------
    */

    else {

      items.push({

        customer_id:
          customerId,

        product_id:
          product.id,

        sku:
          product.sku,

        name:
          product.name,

        price:
          product.price,

        quantity:
          qty

      });

    }

    localStorage.setItem(

      this.panierKey,

      JSON.stringify(items)

    );

  }

  /*
  |-----------------------------------
  | PANIER CUSTOMER
  |-----------------------------------
  */

  // getPanierCustomer() {

  //   const customerId =

  //     localStorage.getItem(
  //       'customer_id'
  //     );

  //   const items =
  //     this.getPanierProduit();

  //   return items.filter(

  //     (item: any) =>

  //       item.customer_id ==
  //       customerId

  //   );

  // }

  getPanierCustomer() {
    const items = this.getPanierProduit();
    const customerId = localStorage.getItem('customer_id');

    const customerPanier = items.filter(
      (item: any) => item.customer_id == customerId
    );

    console.log(customerPanier);
    return customerPanier;
  }

  /*
  |-----------------------------------
  | DELETE PRODUIT
  |-----------------------------------
  */

  deleteProduit(productId: number) {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    let items =
      this.getPanierProduit();

    items = items.filter(

      (item: any) =>

        !(

          item.product_id ==
          productId

          &&

          item.customer_id ==
          customerId

        )

    );

    localStorage.setItem(

      this.panierKey,

      JSON.stringify(items)

    );

  }

  /*
  |-----------------------------------
  | UPDATE QUANTITY
  |-----------------------------------
  */

  updateCart(
    productId: number,
    qty: number
  ) {

    let items =
      this.getPanierProduit();

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    const product = items.find(

      (item: any) =>

        item.product_id ==
        productId

        &&

        item.customer_id ==
        customerId

    );

    if (product) {

      product.quantity = qty;

    }

    localStorage.setItem(

      this.panierKey,

      JSON.stringify(items)

    );

  }

  /*
  |-----------------------------------
  | VIDER PANIER
  |-----------------------------------
  */

  viderPanier() {

    const customerId =

      localStorage.getItem(
        'customer_id'
      );

    let items =
      this.getPanierProduit();

    items = items.filter(

      (item: any) =>

        item.customer_id !=
        customerId

    );

    localStorage.setItem(

      this.panierKey,

      JSON.stringify(items)

    );

  }

}