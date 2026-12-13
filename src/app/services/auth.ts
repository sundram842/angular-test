import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

    isLoggedIn = false;

  role: 'admin' | 'customer' | null = null;

  login(role: 'admin' | 'customer') {
    this.isLoggedIn = true;
    this.role = role;
  }

  logout() {
    this.isLoggedIn = false;
    this.role = null;
  }


}
