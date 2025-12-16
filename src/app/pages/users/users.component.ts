import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

import Swal from 'sweetalert2';

import { User } from './user.model';
import { UsersService } from '../../core/services/users.service';
import { UserDialog } from './user-dialog/user-dialog.component';
import { firstValueFrom } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit {

  users: User[] = [];
  filtered: User[] = [];
  search = '';

displayedColumns = ['username', 'fullName', 'email', 'roles', 'isActive', 'actions'];

  constructor(
    private usersService: UsersService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.usersService.findAll().subscribe(users => {
      this.users = users;
      this.filtered = users;
    });
  }

  filter() {
    const v = this.search.toLowerCase();
    this.filtered = this.users.filter(u =>
      u.username.toLowerCase().includes(v) ||
      u.fullName.toLowerCase().includes(v) ||
      u.email.toLowerCase().includes(v)
    );
  }

  edit(user: User) {
    this.dialog.open(UserDialog, {
      width: '420px',
      data: user,
    }).afterClosed().subscribe(res => {
      if (res) this.load();
    });
  }

  remove(user: User) {
    Swal.fire({
      title: 'Supprimer cet utilisateur ?',
      text: `${user.fullName} (${user.username})`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#cb224b',
      confirmButtonText: 'Supprimer',
    }).then(r => {
      if (r.isConfirmed) {
        this.usersService.delete(user.id).subscribe(() => {
          Swal.fire('Supprimé', 'Utilisateur supprimé', 'success');
          this.load();
        });
      }
    });
  }
  create() {
  this.dialog.open(UserDialog, { width: '450px' })
    .afterClosed()
    .subscribe((res) => {
      if (res) {
        // Ici tu peux appeler ton API POST /users

        // this.usersService.create(res).subscribe(() => this.load());
        firstValueFrom(this.usersService.createUser(res)).then(() => {
          Swal.fire('Succès', 'Utilisateur créé', 'success');
          this.load(); // recharge la liste
        });
      }
    });
}
}
