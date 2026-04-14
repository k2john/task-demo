import { Injectable, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private nextId = 3;

  tasks = signal<Task[]>([
    { id: 1, title: 'Learn Angular' },
    { id: 2, title: 'Build Project' }
  ]);

  addTask(title: string) {
    this.tasks.update(tasks => [
      ...tasks,
      { id: this.nextId++, title }
    ]);
  }

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}
