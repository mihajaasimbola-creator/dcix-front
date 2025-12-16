import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

import { TokenService } from '../core/services/token.service';
import { MenuItem, MENU_CONFIG } from './menu_config/menu.config';
import { User } from '../pages/users/user.model';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {

  menus: MenuItem[] = [];
  user: User | null = null;

  constructor(private token: TokenService) {
    const userRoles = this.token.getRoles();
    this.user = this.token.getCurrentUser();
    console.log('Current User:', this.user);
    this.menus = MENU_CONFIG.filter(menu =>
      menu.roles.some(r => userRoles.includes(r))
    );
  }
  logout() {
    this.token.clear();
    window.location.href = '/login';
  }
}

