import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface TmsUser {
  displayName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  currentUser = signal<TmsUser | null>(null);

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role;
  }

  async login(credentials: LoginRequest) {
    await firstValueFrom(
      this.http.post<void>('/api/auth/login', credentials, {
        withCredentials: true,
      }),
    );

    const user = await firstValueFrom(
      this.http.get<TmsUser>('/api/auth/me', {
        withCredentials: true,
      }),
    );
    this.currentUser.set(user);
  }
}
