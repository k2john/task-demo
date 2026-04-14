import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6">

      <h1 class="text-3xl font-bold text-white mb-8 text-center">
        Dashboard
      </h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

        <!-- Tasks Card -->
        <div class="backdrop-blur-lg bg-white/20 border border-white/30 text-white p-6 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300">

          <h3 class="text-2xl font-semibold mb-2">📋 Tasks</h3>
          <p class="text-white/80 mb-6">Manage your daily tasks efficiently</p>

          <button
            class="w-full py-2 rounded-xl bg-green-400 hover:bg-green-500 text-white font-semibold shadow-md active:scale-95 transition"
            (click)="goTasks()">
            Open Tasks
          </button>
        </div>

        <!-- Account Card -->
        <div class="backdrop-blur-lg bg-white/20 border border-white/30 text-white p-6 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300">

          <h3 class="text-2xl font-semibold mb-2">👤 Account</h3>
          <p class="text-white/80 mb-6">Manage your session and logout</p>

          <button
            class="w-full py-2 rounded-xl bg-red-400 hover:bg-red-500 text-white font-semibold shadow-md active:scale-95 transition"
            (click)="logout()">
            Logout
          </button>
        </div>

      </div>

    </div>
  `
})
export class DashboardComponent {
  constructor(private router: Router, private auth: AuthService) {}

  goTasks() {
    this.router.navigate(['/tasks']);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
