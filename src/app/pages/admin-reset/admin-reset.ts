import { Component } from '@angular/core';

import { Router } from '@angular/router';

import { Admin } from '../../services/admin';

@Component({
  selector: 'app-admin-reset',
  standalone: true,
  imports: [],
  templateUrl: './admin-reset.html',
  styleUrl: './admin-reset.css',
})
export class AdminReset {

  constructor(

    private router: Router,

    private admin: Admin

  ) {}

  reset() {

    this.admin
      .resetData()
      .subscribe({

        next: (res: any) => {

          console.log(res);

          // garder token admin

          const adminToken =
            localStorage.getItem('admin_token');

          localStorage.clear();

          if (adminToken) {

            localStorage.setItem(
              'admin_token',
              adminToken
            );

          }

          alert(
            'Données réinitialisées ✔'
          );

          this.router.navigate([
            '/admin/import-data'
          ]);

        },

        error: (err) => {

          console.log(err);

          alert(
            'Erreur réinitialisation'
          );

        }

      });

  }

}