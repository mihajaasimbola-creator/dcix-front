import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { AuthService } from '../../core/services/auth.service';
import { TokenService } from '../../core/services/token.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email = '';
  password = '';

  router = inject(Router);
  private tokenService = inject(TokenService);


  constructor(private auth: AuthService) {}

  login() {
    firstValueFrom(this.auth.login(this.email, this.password))
      .then((response) => {
        console.log(response);
        if(response?.access_token) {
          console.log('acessToken');
          this.tokenService.save(response.access_token);
          this.router.navigate(['/dashboard']);
        }


      })
      .catch((error) => {
        console.error('Erreur de connexion :', error);
        alert('Échec de la connexion. Veuillez vérifier vos identifiants.');
      });

  }
}
