import { Component, OnInit } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Panier } from '../../services/panier';
import { CommandeService } from '../../services/commande';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  message: string = '';
  panierLocal: any[] = [];
  isProcessing: boolean = false;

  // Formulaire lié au HTML
  form = {
    billing: {
      first_name: 'dera',
      last_name: 'rajao',
      email: 'dera@rajao.com',
      company_name: 'Bagisto',
      address: 'Lot 123 Rue tana',
      city: 'Marero',
      state: 'LA', 
      country: 'US',
      postcode: '70072',
      phone: '0340000000'
    }
  };

  shippingMethod = 'free_shipping_free_shipping'; 
  paymentMethod = 'cashondelivery';

  constructor(
    private panier: Panier,
    private commande: CommandeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.panierLocal = this.panier.getPanierCustomer();
  }

  async validerCommande() {
  if (this.isProcessing) return;

  const items = this.panier.getPanierCustomer();
  if (!items || items.length === 0) {
    alert('Votre panier est vide');
    return;
  }

  const token = localStorage.getItem('token') || localStorage.getItem('customer_token');
  if (!token) {
    localStorage.setItem('redirect_after_login', '/checkout');
    alert('Vous devez être connecté pour passer une commande.');
    this.router.navigate(['/customer/login']);
    return;
  }

  this.isProcessing = true;
  this.message = '';

  try {
    // ÉTAPE 1 : Vider le panier distant
    // console.log('Vidage panier distant...');
    // try {
    //   await lastValueFrom(this.commande.clearRemoteCart());
    // } catch (e) {
    //   console.warn('Vidage ignoré');
    // }

    // ÉTAPE 2 : Synchroniser les articles
    console.log('Synchronisation...');
    await this.syncRemoteCart();
    await new Promise(resolve => setTimeout(resolve, 500));

    // ✅ ÉTAPE 3 : Sauvegarde adresse DIRECTEMENT sans vérifier customer_id
    const commonAddress = {
      first_name: this.form.billing.first_name || 'Client',
      last_name:  this.form.billing.last_name  || 'Test',
      email:      this.form.billing.email      || 'client@test.com',
      address:    [this.form.billing.address],
      city:       this.form.billing.city,
      state:      this.form.billing.state || 'Analamanga',
      country:    'MG',
      postcode:   '101',
      phone:      String(this.form.billing.phone).replace(/\s/g, ''),
    };

    const addressPayload = {
      billing:  { ...commonAddress },
      shipping: { ...commonAddress },
    };

    console.log('Sauvegarde adresse...');
    const addrResult: any = await lastValueFrom(this.commande.saveAddress(addressPayload));
    console.log('Adresse OK:', JSON.stringify(addrResult));

    console.log('Sauvegarde livraison...');
    await lastValueFrom(this.commande.saveShipping({
      shipping_method: this.shippingMethod
    }));

    console.log('Sauvegarde paiement...');
    await lastValueFrom(this.commande.savePayment({
      payment: { method: this.paymentMethod }
    }));

    console.log('Finalisation...');
    await lastValueFrom(this.commande.saveOrder());

    this.panier.viderPanier();
    alert('Félicitations ! Votre commande est validée.');
    this.router.navigate(['/my-orders']);

  } catch (error: any) {
    console.error('Erreur détaillée:', error);

    // ✅ Log le body exact de l'erreur 400
    if (error.status === 400) {
      console.error('Body 400:', JSON.stringify(error.error));
    }
    if (error.status === 422) {
      const validationErrors = error.error?.errors || {};
      this.message = 'Erreur validation : ' + Object.values(validationErrors).flat().join(', ');
    } else {
      this.message = error.error?.message || error.message || 'Une erreur est survenue.';
    }
    alert(this.message);
  } finally {
    this.isProcessing = false;
  }
}

  // async validerCommande() {
  //   if (this.isProcessing) return;

  //   const items = this.panier.getPanierCustomer();
  //   if (!items || items.length === 0) {
  //     alert('Votre panier est vide');
  //     return;
  //   }

  //   this.isProcessing = true;
  //   this.message = '';

  //   try {
  //     // 1. Force la liaison Client <-> Panier en base de données
  //     console.log('Initialisation du panier distant...');
  //     const remoteCart: any = await lastValueFrom(this.commande.getRemoteCart());
      
  //     // Si le panier distant est vide en base, on pousse les produits locaux
  //     if (!remoteCart?.data?.items?.length) {
  //       console.log('Panier distant vide, synchronisation...');
  //       await this.syncRemoteCart();
  //       // Petit délai pour laisser Bagisto calculer les totaux
  //       await new Promise(resolve => setTimeout(resolve, 500));
  //       await lastValueFrom(this.commande.getRemoteCart());
  //     }

  //     // 2. Préparation du Payload Adresse (CORRECTIF DES 8 ERREURS)
  //     const commonAddress = {
  //       first_name: this.form.billing.first_name || 'Marie',
  //       last_name: this.form.billing.last_name || 'Francia',
  //       email: this.form.billing.email || 'marie@example.com',
  //       address: [this.form.billing.address], // Doit être un tableau
  //       city: this.form.billing.city,
  //       state: this.form.billing.state || 'Analamanga', 
  //       country: 'MG',
  //       postcode: '101',
  //       phone: String(this.form.billing.phone).replace(/\s/g, ''),
  //     };

  //     const addressPayload = {
  //       billing: commonAddress,
  //       // shipping: { 
  //       //   ...commonAddress, // On copie TOUS les champs dans shipping
  //       //   use_for_shipping: true 
  //       // }
  //       shipping: commonAddress,
  //     };

  //     // 3. Exécution des étapes du Checkout Bagisto
  //     console.log('Sauvegarde adresse...');
  //     await lastValueFrom(this.commande.saveAddress(addressPayload));

  //     console.log('Sauvegarde livraison...');
  //     await lastValueFrom(this.commande.saveShipping({ 
  //       shipping_method: this.shippingMethod 
  //     }));

  //     console.log('Sauvegarde paiement...');
  //     await lastValueFrom(this.commande.savePayment({ 
  //       payment: { method: this.paymentMethod } 
  //     }));

  //     console.log('Finalisation de la commande...');
  //     await lastValueFrom(this.commande.saveOrder());

  //     // 4. Succès
  //     this.panier.viderPanier();
  //     alert('Félicitations ! Votre commande est validée.');
  //     this.router.navigate(['/my-orders']);

  //   } catch (error: any) {
  //     console.error('Erreur détaillée:', error);
      
  //     if (error.status === 422) {
  //       const validationErrors = error.error.errors;
  //       this.message = "Erreur validation : " + Object.values(validationErrors).flat().join(', ');
  //     } else {
  //       this.message = error.error?.message || error.message || "Une erreur est survenue.";
  //     }
      
  //     alert(this.message);
  //   } finally {
  //     this.isProcessing = false;
  //   }
  // }

  

  private async syncRemoteCart() {
  console.log('Token utilisé:', localStorage.getItem('token') || localStorage.getItem('customer_token'));
  const items = this.panier.getPanierCustomer();
  for (const item of items) {
    try {
      const pId = Number(item.product_id || item.id);
      const qty = Number(item.quantity || 1);
      const result: any = await lastValueFrom(this.commande.addCartItem(pId, qty));
      // ✅ Log la réponse complète
      console.log('addCartItem résultat:', JSON.stringify(result));
    } catch (e: any) {
      // ✅ Log l'erreur complète
      console.error('addCartItem erreur:', JSON.stringify(e?.error), 'status:', e?.status);
    }
  }
}
}