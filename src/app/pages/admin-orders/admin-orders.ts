import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminOrdersService } from '../../services/admin-orders';


@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders {

  orders: any[] = [];
  message = '';

  constructor(private service: AdminOrdersService) { }

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.service.getOrders().subscribe({
      next: (res: any) => {
        this.orders = res.data || res.orders || res;
      },
      error: (err) => {
        console.log(err);
        this.message = 'Erreur chargement commandes';
      }
    });
  }

  // ship(id: number) {
  //   this.service.shipOrder(id).subscribe({
  //     next: () => {
  //       this.message = 'Commande envoyée ✔';
  //       this.loadOrders();
  //     },
  //     error: () => {
  //       this.message = 'Erreur ship ❌';
  //     }
  //   });
  // }

  // invoice(id: number) {
  //   this.service.invoiceOrder(id).subscribe({
  //     next: () => {
  //       this.message = 'Commande payée ✔';
  //       this.loadOrders();
  //     },
  //     error: () => {
  //       this.message = 'Erreur invoice ❌';
  //     }
  //   });
  // }

  // 1. Déclare cette variable en haut de ta classe
isProcessing = false;

ship(id: number) {
    this.isProcessing = true; // Désactive les boutons
    this.service.shipOrder(id).subscribe({
        next: () => {
            this.message = 'Commande envoyée ✔';
            this.isProcessing = false; // Réactive
            this.loadOrders();
        },
        error: () => {
            this.message = 'Erreur ship ❌';
            this.isProcessing = false; // Réactive même en cas d'erreur
        }
    });
}

invoice(id: number) {
    this.isProcessing = true; // Désactive les boutons
    this.service.invoiceOrder(id).subscribe({
        next: () => {
            this.message = 'Commande payée ✔';
            this.isProcessing = false; // Réactive
            this.loadOrders();
        },
        error: () => {
            this.message = 'Erreur invoice ❌';
            this.isProcessing = false; // Réactive même en cas d'erreur
        }
    });
}

}