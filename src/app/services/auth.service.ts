import { Injectable, computed, signal } from '@angular/core';

/** Very small fake auth service used by the route guard. Demo credentials: admin / admin123 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'sms_user';

  readonly user = signal<string | null>(localStorage.getItem(this.storageKey));
  readonly isLoggedIn = computed(() => this.user() !== null);

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem(this.storageKey, username);
      this.user.set(username);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.user.set(null);
  }
}
