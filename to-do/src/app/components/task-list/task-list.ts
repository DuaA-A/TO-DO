import { Component, signal, computed, inject } from '@angular/core';
import { AbstractControl,ValidatorFn, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators,} from '@angular/forms';
import { Task } from '../../models/task.model';
import { TaskItem } from '../task-item/task-item';

function trimmedTextValidator(minLength = 0): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '') as string;

    if (value.length === 0) {
      return null;
    }

    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return { whitespace: true };
    }

    if (minLength > 0 && trimmed.length < minLength) {
      return { minlength: { requiredLength: minLength, actualLength: trimmed.length } };
    }

    return null;
  };
}

@Component({
  imports: [TaskItem, ReactiveFormsModule],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  private fb = inject(FormBuilder);
  private nextId = 4;

  tasks = signal<Task[]>([
    { id: 1, title: 'task 1', description: "here's task1 description", done: true, createdAt: new Date() },
    { id: 2, title: 'task 2', description: "here's task2 description", done: false, createdAt: new Date() },
    { id: 3, title: 'task 3', description: "here's task3 description", done: false, createdAt: new Date() },
  ]);

  statusCounter = computed(() => {
    const total = this.tasks().length;
    const completed = this.tasks().filter((t) => t.done).length;
    return `${completed} of ${total} tasks done`;
  });

  taskForm = this.fb.nonNullable.group({
    title: [
      '',
      [Validators.required, Validators.maxLength(80), trimmedTextValidator(3)],
    ],
    description: ['', [Validators.maxLength(150)]],
  });

  get titleControl() {
    return this.taskForm.controls.title;
  }

  get descControl() {
    return this.taskForm.controls.description;
  }

  handleToggle(taskId: number): void {
    this.tasks.update((currList) =>
      currList.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
    );
  }

  handleDelete(taskId: number): void {
    this.tasks.update((currList) => currList.filter((task) => task.id !== taskId));
  }

  addTask(): void {
    const rawTitle = this.titleControl.value.trim();
    if (this.taskForm.invalid || rawTitle.length < 3) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const rawDesc = this.descControl.value.trim();
    const newTask: Task = {
      id: this.nextId++,
      title: rawTitle,
      description: rawDesc || undefined,
      done: false,
      createdAt: new Date(),
    };

    this.tasks.update((currList) => [...currList, newTask]);
    this.taskForm.reset();
  }
}