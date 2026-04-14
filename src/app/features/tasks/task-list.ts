import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './task.service';

@Component({
  standalone: true,
  selector: 'app-task-list',
  imports: [NgFor, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6">

      <div class="max-w-2xl mx-auto backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-6 text-white">

        <!-- Title -->
        <h2 class="text-3xl font-bold mb-6 text-center">
          📋 Task Manager
        </h2>

        <!-- ADD TASK -->
        <div class="flex gap-2 mb-6">
          <input
            [(ngModel)]="newTask"
            placeholder="Enter a new task..."
            class="w-full px-4 py-2 rounded-xl bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          />

          <button
            class="px-4 py-2 rounded-xl bg-blue-400 hover:bg-blue-500 text-white font-semibold shadow-md active:scale-95 transition"
            (click)="addTask()">
            Add
          </button>
        </div>

        <!-- TASK LIST -->
        <div class="space-y-4">

          <div
            *ngFor="let task of tasks()"
            class="flex justify-between items-center bg-white/30 backdrop-blur-md px-4 py-3 rounded-xl shadow hover:shadow-lg hover:scale-[1.02] transition duration-200">

            <!-- Task Title -->
            <span
              (click)="view(task.id)"
              class="cursor-pointer font-medium hover:underline">
              {{ task.title }}
            </span>

            <!-- Delete Button -->
            <button
              class="bg-red-400 hover:bg-red-500 px-3 py-1 rounded-lg text-white text-sm shadow active:scale-95 transition"
              (click)="deleteTask(task.id)">
              Delete
            </button>

          </div>

        </div>

      </div>
    </div>
  `
})
export class TaskListComponent {
  private taskService = inject(TaskService);
  private router = inject(Router);

  tasks = this.taskService.tasks;
  newTask = '';

  addTask() {
    if (this.newTask.trim()) {
      this.taskService.addTask(this.newTask);
      this.newTask = '';
    }
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }

  view(id: number) {
    this.router.navigate(['/tasks', id]);
  }
}
