import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})
export class AdminLogin {
  form = {
    email: 'admin@example.com',

    password: 'admin123',

    device_name: 'Angular'
  };

  constructor(
    private auth: Auth,
    private router: Router
  ){}

  login(){
    this.auth.login(this.form).subscribe({
      next: (res: any) => {
        console.log(res);

        // localStorage.setItem('admin',
        //   JSON.stringify(res)
        // );
        this.auth.saveToken(res.token);

        alert('Connexion réussie');

        this.router.navigate(
          ['/admin/reset']
        );
      },
      error: (err) => {
        console.log(err);
        alert('Erreur de connexion');
      }
    });
  }
}
