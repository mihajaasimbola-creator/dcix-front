import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';
import { catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private token: TokenService,
    private router: Router
  ) {}

  canActivate() {
    const token = this.token.get();

    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    return this.auth.verifyToken().pipe(
      map(() => true),
      catchError(() => {
        this.token.clear();
        this.router.navigate(['/login']);
        return of(false);
      })
    );
  }
}
