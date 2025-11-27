import { Injectable } from '@angular/core';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private token: TokenService) {}

  login(email: string, password: string) {

    // Simulation d’API
    if (email === 'admin@test.com') {
      const fakeToken = this.generateToken('ADMIN');
      this.token.save(fakeToken);
      return true;
    }

    if (email === 'user@test.com') {
      const fakeToken = this.generateToken('USER');
      this.token.save(fakeToken);
      return true;
    }

    return false;
  }

  logout() {
    this.token.clear();
  }

  private generateToken(role: string) {
    return `header.${btoa(JSON.stringify({ role }))}.signature`;
  }
}

