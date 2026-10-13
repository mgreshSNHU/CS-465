import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { Storage } from '../storage';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private storage: Storage
  ) {}

  public login(user: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      user
    ).pipe(
      tap((response: AuthResponse) => {
        this.storage.saveToken(response.token);
      })
    );
  }

  public logout(): void {
    this.storage.removeToken();
  }

  public getToken(): string | null {
    return this.storage.getToken();
  }

  public isLoggedIn(): boolean {
    return !!this.getToken();
  }
}