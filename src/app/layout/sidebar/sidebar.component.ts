import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TokenService } from '../../core/services/token.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ OBLIGATOIRE
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  role = '';
  menus: any[] = [];

  constructor(private token: TokenService) {
    this.role = this.token.getRole();

    if (this.role === 'ADMIN') {
      this.menus = [
        { title: 'Dashboard', route: '/dashboard' },
        { title: 'Utilisateurs', route: '/users' },
      ];
    } else {
      this.menus = [
        { title: 'Dashboard', route: '/dashboard' },
      ];
    }
  }
}
