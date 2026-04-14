import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isLoggedIn = signal(false);

  // Demo credentials
  private username = 'admin';
  private password = '1234';

  login(user: string, pass: string): boolean {
    if (user === this.username && pass === this.password) {
      this.isLoggedIn.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn.set(false);
  }
}
