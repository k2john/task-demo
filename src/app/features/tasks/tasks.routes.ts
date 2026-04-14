import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list';
import { TaskDetailComponent } from './task-detail';

export const TASK_ROUTES: Routes = [
  { path: '', component: TaskListComponent },
  { path: ':id', component: TaskDetailComponent }
];
