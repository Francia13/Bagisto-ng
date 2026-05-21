import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Customer } from '../../services/customer';

@Component({
  selector: 'app-customer-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './customer-register.html',
  styleUrl: './customer-register.css',
})
export class CustomerRegister {

  form = {

    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: ''

  };

  constructor(

    private customer: Customer,
    private router: Router

  ) {}

  register() {

    this.customer
      .register(this.form)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          alert('Compte créé avec succès');

          this.router.navigate([
            '/customer/login'
          ]);

        },

        error: (err) => {

          console.log(err);

          alert('Erreur inscription');

        }

      });

  }

}