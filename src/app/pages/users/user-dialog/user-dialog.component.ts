import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import Swal from 'sweetalert2';

@Component({
  standalone: true,
  selector: 'app-user-dialog',
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,       // dialog elements
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './user-dialog.component.html',
  styleUrls: ['./user-dialog.component.scss']
})
export class UserDialog {
  user: any = {};
  roles = [
    { id: 1, name: 'ADMIN' },
    { id: 10, name: 'MANAGER' },
    { id: 11, name: 'AGENT_TELEPRO' }
  ];

  constructor(
    public dialogRef: MatDialogRef<UserDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.user = { ...data, roles_id: data.roles.map((r: any) => r.id) };
    } else {
      this.user = { username: '', password: '', fullName: '', email: '', isActive: true, roles_id: [] };
    }
  }

  save() {
    if (!this.user.username || !this.user.fullName || !this.user.email) {
      Swal.fire('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
      return;
    }
    this.dialogRef.close(this.user);
  }
}
