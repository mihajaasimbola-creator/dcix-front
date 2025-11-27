import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

import { TokenService } from '../core/services/token.service';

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
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {

  role = '';
  menus: any[] = [];

  constructor(private token: TokenService) {
    this.role = this.token.getRole();

    if (this.role === 'ADMIN') {
      this.menus = [
        { title: 'Dashboard', route: '/dashboard', icon: 'fa-solid fa-chart-line' },
        { title: 'Utilisateurs', route: '/users', icon: 'fa-solid fa-users' },
      ];
    } else {
      this.menus = [
        { title: 'Dashboard', route: '/dashboard', icon: 'fa-solid fa-chart-line' },
      ];
    }
  }
}
