import { Component,input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  imports: [],
  selector: 'app-task-item',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
})
export class TaskItem {
  // Required input property receiving task data from parent
  task = input.required<Task>();

  toggled = output<number>();
  deleted = output<number>();

  onToggle() {
    this.toggled.emit(this.task().id);
  }

  onDelete() {
    this.deleted.emit(this.task().id);
  }

  
}
