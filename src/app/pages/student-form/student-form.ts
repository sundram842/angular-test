import { Component, Input, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormArray, FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { COURSES, Student, StudentData } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';
import { minItemsValidator, noWhitespaceValidator, uniqueEmailValidator } from '../../validators/custom-validators';

/**
 * REACTIVE FORM used for both "Add" (/students/new) and "Edit" (/students/:id/edit).
 * Shows: FormBuilder, FormGroup, FormArray, built-in + custom validators,
 * valueChanges, patchValue, and a CanDeactivate guard.
 */
@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule, RouterLink, JsonPipe],
  templateUrl: './student-form.html',
})
export class StudentForm implements OnInit, OnDestroy, HasUnsavedChanges {
  /** ":id" route param – only present in edit mode. */
  @Input() id?: string;

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  protected readonly courses = COURSES;
  protected readonly letterGrade = signal('F');
  protected editingStudent: Student | undefined;
  protected notFound = false;
  private saved = false;
  private gradeSub?: Subscription;

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), noWhitespaceValidator]],
    email: [
      '',
      [Validators.required, Validators.email, uniqueEmailValidator(this.studentService, () => this.editingStudent?.id ?? null)],
    ],
    age: [18, [Validators.required, Validators.min(16), Validators.max(60)]],
    course: ['', Validators.required],
    grade: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    subjects: this.fb.array([this.newSubjectControl()], minItemsValidator(1)),
  });

  get isEdit(): boolean {
    return !!this.id;
  }

  get subjects(): FormArray<FormControl<string>> {
    return this.form.controls.subjects;
  }

  ngOnInit(): void {
    if (this.isEdit) {
      this.editingStudent = this.studentService.getById(Number(this.id));
      if (this.editingStudent) {
        this.fillForm(this.editingStudent);
      } else {
        this.notFound = true;
      }
    }

    // React to a single control's value changes.
    this.gradeSub = this.form.controls.grade.valueChanges.subscribe((grade) => this.letterGrade.set(this.toLetter(grade)));
    this.letterGrade.set(this.toLetter(this.form.controls.grade.value));
  }

  // Lifecycle cleanup: stop listening when the component is destroyed.
  ngOnDestroy(): void {
    this.gradeSub?.unsubscribe();
  }

  // ---- FormArray helpers ----
  protected addSubject(): void {
    this.subjects.push(this.newSubjectControl());
    this.subjects.markAsDirty();
  }

  protected removeSubject(index: number): void {
    this.subjects.removeAt(index);
    this.subjects.markAsDirty();
  }

  // ---- Validation helpers used by the template ----
  protected showErrors(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const data: StudentData = {
      ...raw,
      name: raw.name.trim(),
      email: raw.email.trim(),
      subjects: raw.subjects.map((s) => s.trim()).filter((s) => s.length > 0),
    };

    if (this.editingStudent) {
      this.studentService.update(this.editingStudent.id, data);
    } else {
      this.studentService.add(data);
    }
    this.saved = true;
    this.router.navigate(['/students']);
  }

  protected onReset(): void {
    if (this.editingStudent) {
      this.fillForm(this.editingStudent);
    } else {
      this.form.reset();
      this.subjects.clear();
      this.subjects.push(this.newSubjectControl());
    }
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  // Called by unsavedChangesGuard before leaving the page.
  hasUnsavedChanges(): boolean {
    return this.form.dirty && !this.saved;
  }

  private fillForm(student: Student): void {
    this.subjects.clear();
    student.subjects.forEach((s) => this.subjects.push(this.newSubjectControl(s)));
    this.form.patchValue(student);
  }

  private newSubjectControl(value = ''): FormControl<string> {
    return this.fb.control(value, [Validators.required, noWhitespaceValidator]);
  }

  private toLetter(grade: number): string {
    if (grade >= 90) return 'A+';
    if (grade >= 75) return 'A';
    if (grade >= 60) return 'B';
    if (grade >= 50) return 'C';
    return 'F';
  }
}
