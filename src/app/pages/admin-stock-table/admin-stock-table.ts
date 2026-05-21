import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { AdminStockTable }

from '../../services/admin-stock-table';

@Component({

  selector: 'app-admin-stock-table',

  standalone: true,

  imports: [

    CommonModule,

    FormsModule

  ],

  templateUrl:

    './admin-stock-table.html',

  styleUrl:

    './admin-stock-table.css'

})

export class AdminStockTablePage

implements OnInit {

  products: any[] = [];

  imageURL =

    'http://127.0.0.1:8000/storage/';

  constructor(

    private stock:

    AdminStockTable

  ) {}

  ngOnInit(): void {

    this.loadStocks();

  }

  loadStocks() {

    this.stock

      .getStocks()

      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.products =

            res.data;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  update(item: any) {

    this.stock

      .updateStock(

        item.id,

        item.qty

      )

      .subscribe({

        next: () => {

          alert(

            'Stock mis à jour ✔'

          );

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}