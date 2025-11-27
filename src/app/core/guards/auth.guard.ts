import { Injectable } from '@angular/core';
import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private token: TokenService, private router: Router) {}

  canActivate(): boolean {
    const token = this.token.get();
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }
}

