import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../../pages/users/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private apiUrl = environment.apiUrl+'/users';

  constructor(private http: HttpClient) {}

  findAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  createUser(user: User) {
    return this.http.post<User>(`${this.apiUrl}/create-user`, [user]);
  }
}
