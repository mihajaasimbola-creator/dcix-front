import { Injectable, inject } from "@angular/core";
import { PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { User } from "../../pages/users/user.model";

@Injectable({ providedIn: 'root' })
export class TokenService {

  private platformId = inject(PLATFORM_ID);

  save(access_token: string) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('access_token', access_token);
    }
  }

  get(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('access_token');
    }
    return null;
  }

  getRoles(): string[] {
    const token = this.get();
    if (!token) return [];

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      if (!Array.isArray(payload.roles)) return [];

      return payload.roles.map((r: any) => r.name);
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  clear() {
    localStorage.removeItem('token');
  }

  getCurrentUser(): User | null {
    const access_token = this.get();
    if (!access_token) return null;

    try {
      const payload = JSON.parse(atob(access_token.split('.')[1]));
      console.log('Token Payload:', payload);
      // payload contient normalement : id, username, email, roles, etc.
      return {
        id: payload.id,
        username: payload.username,
        fullName: payload.fullName,
        email: payload.email,
        isActive: payload.isActive,
        roles: payload.roles || []
      };
    } catch {
      return null;
    }
  }
}
