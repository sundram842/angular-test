import { AfterViewInit, Component, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { StudentCard } from '../../components/student-card/student-card';
import { LifecycleLog } from '../../components/lifecycle-log/lifecycle-log';
import { HighlightDirective } from '../../directives/highlight.directive';

/**
 * PARENT COMPONENT
 *  - passes each student down to <app-student-card> with [student]
 *  - listens to the card's (viewDetails), (deleteStudent), (boostGrade) events
 *  - uses @ViewChild + ngAfterViewInit to focus the search box
 */
@Component({
  selector: 'app-student-list',
  imports: [RouterLink, StudentCard, LifecycleLog, HighlightDirective],
  templateUrl: './student-list.html',
})
export class StudentList implements AfterViewInit {
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>;

  protected readonly searchTerm = signal('');
  protected readonly showCards = signal(true);
  protected readonly lastAction = signal('');

  protected readonly filteredStudents = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.studentService
      .students()
      .filter((s) => s.name.toLowerCase().includes(term) || s.course.toLowerCase().includes(term));
  });

  protected readonly averageGrade = computed(() => {
    const list = this.studentService.students();
    return list.length ? Math.round(list.reduce((sum, s) => sum + s.grade, 0) / list.length) : 0;
  });

  // The template (and the #searchBox element) exists only after the view is initialised.
  ngAfterViewInit(): void {
    this.searchBox.nativeElement.focus();
  }

  protected onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  // ---- Handlers for the child's @Output() events ----
  protected onViewDetails(student: Student): void {
    this.router.navigate(['/students', student.id]);
  }

  protected onDelete(student: Student): void {
    if (confirm(`Delete ${student.name}?`)) {
      this.studentService.delete(student.id);
      this.lastAction.set(`${student.name} was deleted.`);
    }
  }

  protected onBoostGrade(student: Student): void {
    const grade = Math.min(100, student.grade + 5);
    this.studentService.update(student.id, { grade });
    this.lastAction.set(`${student.name}'s grade raised to ${grade}%.`);
  }
}
