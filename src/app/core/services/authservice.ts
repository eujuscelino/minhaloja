import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'user';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = `${environment.apiUrl}/users`;
  public currentUser = signal<User | null>(null);

  constructor(private http: HttpClient) {
    const saved = localStorage.getItem('currentUser');
    if (saved) this.currentUser.set(JSON.parse(saved));
  }

  login(email: string, password: string): Observable<User | null> {
    return this.http.get<User[]>(`${this.url}?email=${email}&password=${password}`).pipe(
      map((users) => {
        const u = users[0] || null;
        this.currentUser.set(u);
        if (u) localStorage.setItem('currentUser', JSON.stringify(u));
        return u;
      })
    );
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
  }

  register(user: User) {
    return this.http.post<User>(this.url, user);
  }

  isLoggedIn(): boolean {
    return !!this.currentUser();
  }
  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }
}
