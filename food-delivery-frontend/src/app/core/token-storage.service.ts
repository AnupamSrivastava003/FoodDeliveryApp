import { Injectable } from '@angular/core';

const TOKEN_KEY = 'auth_token';
const ROLE_KEY = 'auth_role';
const EXPIRES_AT = 'auth_expires_at'; // optional

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  saveToken(token: string, ttlMs?: number) {
    localStorage.setItem(TOKEN_KEY, token);
    if (ttlMs) {
      const expireAt = Date.now() + ttlMs;
      localStorage.setItem(EXPIRES_AT, expireAt.toString());
    } else {
      localStorage.removeItem(EXPIRES_AT);
    }
  }
  getToken(): string | null {
    const expires = localStorage.getItem(EXPIRES_AT);
    if (expires && Date.now() > Number(expires)) {
      this.logout();
      return null;
    }
    return localStorage.getItem(TOKEN_KEY);
  }

  saveRole(role: string) { localStorage.setItem(ROLE_KEY, role); }
  getRole(): string | null { return localStorage.getItem(ROLE_KEY); }

  logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
}

}
