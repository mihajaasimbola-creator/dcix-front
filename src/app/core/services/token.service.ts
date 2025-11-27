import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class TokenService {

  save(token: string) {
    localStorage.setItem('token', token);
  }

  get(): string | null {
    return localStorage.getItem('token');
  }

  clear() {
    localStorage.clear();
  }

  getRole(): string {
    const token = this.get();
    if (!token) return '';
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role;
  }
}
