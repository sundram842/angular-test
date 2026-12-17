import { Injectable, computed, signal } from '@angular/core';
import { Student, StudentData } from '../models/student.model';

/**
 * COMPONENT COMMUNICATION (via a shared service)
 * Any component can inject this service. Because the data lives in a signal,
 * every component that reads it (header count, list, detail page) updates automatically.
 */
@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly _students = signal<Student[]>([
    { id: 1, name: 'Aarav Sharma', email: 'aarav@school.com', age: 20, course: 'Computer Science', grade: 88, subjects: ['DSA', 'Web Development'] },
    { id: 2, name: 'Priya Verma', email: 'priya@school.com', age: 21, course: 'Mathematics', grade: 67, subjects: ['Algebra', 'Statistics'] },
    { id: 3, name: 'Rohan Gupta', email: 'rohan@school.com', age: 19, course: 'Physics', grade: 45, subjects: ['Mechanics'] },
  ]);
  private nextId = 4;

  /** Read-only view so components can't modify the list directly. */
  readonly students = this._students.asReadonly();
  readonly count = computed(() => this._students().length);

  getById(id: number): Student | undefined {
    return this._students().find((s) => s.id === id);
  }

  add(data: StudentData): Student {
    const student: Student = { id: this.nextId++, ...data };
    this._students.update((list) => [...list, student]);
    return student;
  }

  /** Replaces the student with a NEW object, so @Input() bindings see a change (ngOnChanges fires). */
  update(id: number, changes: Partial<StudentData>): void {
    this._students.update((list) => list.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  delete(id: number): void {
    this._students.update((list) => list.filter((s) => s.id !== id));
  }
}
