import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.css',
})
export class MyOrders implements OnInit {

  commandes: any[] = [];

  constructor(
    private http: HttpClient
  ) { }

  ngOnInit(): void {

    this.loadOrders();

  }

  private getLocalOrders() {
    return JSON.parse(localStorage.getItem('mes_commandes') || '[]');
  }

  loadOrders() {

    this.commandes = this.getLocalOrders();

    this.http.get(

      'http://127.0.0.1:8000/api/v1/customer/orders',

      {

        headers: {

          Authorization:
            `Bearer ${localStorage.getItem('customer_token')}`

        }

      }

    )
      .subscribe({

        next: (res: any) => {

          console.log(res);
          this.commandes = [
            ...this.commandes,
            ...(Array.isArray(res.data) ? res.data : [])
          ];

        },
        error: (err: any) => {
          console.error('loadOrders backend failed', err);
        }

      });

  }

}