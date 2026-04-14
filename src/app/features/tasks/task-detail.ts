import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-task-detail',
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6">

      <div class="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-8 text-white w-full max-w-md text-center">

        <!-- Title -->
        <h2 class="text-3xl font-bold mb-4">
          📄 Task Detail
        </h2>

        <!-- Task Info -->
        <p class="text-white/80 mb-2">
          You are viewing details for:
        </p>

        <div class="bg-white/30 rounded-xl py-3 px-4 text-lg font-semibold shadow-inner">
          Task ID: {{ id }}
        </div>

        <!-- Optional Back Button -->
        <button
          class="mt-6 w-full py-2 rounded-xl bg-indigo-400 hover:bg-indigo-500 text-white font-semibold shadow-md active:scale-95 transition"
          onclick="history.back()">
          ← Back
        </button>

      </div>
    </div>
  `
})
export class TaskDetailComponent {
  id: string | null;

  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.paramMap.get('id');
  }
}
