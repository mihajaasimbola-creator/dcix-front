import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, Observable, firstValueFrom } from 'rxjs';

import { TokenService } from './token.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private tokenService = inject(TokenService);

  private apiUrl = environment.apiUrl;

  /**
   * Connexion réelle au backend
   */
  login(username: string, password: string): Observable<any> {


    const body = {
      username,
      password
    };

    console.log(body)
    

    return this.http.post(`${this.apiUrl}/auth/login`, body).pipe(
      tap((response: any) => {
        // ✅ On suppose que le backend renvoie { accessToken: '...' }
        if (response?.accessToken) {
          console.log(response)
        }
      })
    );
  }

  /**
   * Déconnexion
   */
  logout() {
    this.tokenService.clear();
  }

  /**
   * Vérifie si l'utilisateur est connecté
  */
  isAuthenticated(): boolean {
    return !!this.tokenService.get();
  }

  verifyToken(): Observable<{ valid: boolean }> {
    return this.http.get<{ valid: boolean }>(`${this.apiUrl}/auth/verify`);
  }
}
