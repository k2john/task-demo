import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common'; // ✅ ADD THIS

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600">

      <div class="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8 w-80 text-white">

        <h2 class="text-3xl font-bold text-center mb-6 tracking-wide">
          Welcome Back
        </h2>

        <!-- Username -->
        <div class="mb-4">
          <input
            type="text"
            placeholder="Username"
            [(ngModel)]="username"
            class="w-full px-4 py-2 rounded-xl bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        <!-- Password -->
        <div class="mb-4">
          <input
            type="password"
            placeholder="Password"
            [(ngModel)]="password"
            class="w-full px-4 py-2 rounded-xl bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        <!-- Error -->
        <p
          class="text-red-300 text-sm mb-3 text-center bg-red-500/20 py-1 rounded-lg"
          *ngIf="error">
          Invalid credentials
        </p>

        <!-- Button -->
        <button
          class="w-full py-2 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-100 active:scale-95 transition duration-200 shadow-md"
          (click)="login()">
          Login
        </button>

        <!-- Footer -->
        <p class="text-center text-sm text-white/70 mt-4">
          Secure Login System
        </p>

      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    const success = this.auth.login(this.username, this.password);

    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }
  }
}
