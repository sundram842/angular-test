import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { GradeColorDirective } from '../../directives/grade-color.directive';
import { HighlightDirective } from '../../directives/highlight.directive';
import { LifecycleLogService } from '../../services/lifecycle-log.service';

/**
 * CHILD COMPONENT
 *  - Parent -> Child : receives a student through @Input()
 *  - Child -> Parent : notifies the parent through @Output() events
 *  - Lifecycle       : logs ngOnChanges, ngOnInit, ngAfterViewInit and ngOnDestroy
 */
@Component({
  selector: 'app-student-card',
  imports: [RouterLink, HighlightDirective, GradeColorDirective],
  templateUrl: './student-card.html',
})
export class StudentCard implements OnChanges, OnInit, AfterViewInit, OnDestroy {
  @Input({ required: true }) student!: Student;

  @Output() viewDetails = new EventEmitter<Student>();
  @Output() deleteStudent = new EventEmitter<Student>();
  @Output() boostGrade = new EventEmitter<Student>();

  private readonly log = inject(LifecycleLogService);

  constructor() {
    // Inputs are NOT available yet here – use ngOnInit for setup logic.
  }

  // 1. Runs before ngOnInit and again every time an @Input() value changes.
  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['student'];
    if (!change) return;
    if (change.firstChange) {
      this.log.log(`ngOnChanges   → ${change.currentValue.name} received (first change)`);
    } else {
      this.log.log(
        `ngOnChanges   → ${change.currentValue.name}: grade ${change.previousValue.grade} → ${change.currentValue.grade}`,
      );
    }
  }

  // 2. Runs once, after the first ngOnChanges. Inputs are ready here.
  ngOnInit(): void {
    this.log.log(`ngOnInit      → card for ${this.student.name} initialised`);
  }

  // 3. Runs once, after the component's template (view) has been rendered.
  ngAfterViewInit(): void {
    this.log.log(`ngAfterViewInit → card for ${this.student.name} rendered`);
  }

  // 4. Runs just before Angular removes the component. Clean up here.
  ngOnDestroy(): void {
    this.log.log(`ngOnDestroy   → card for ${this.student.name} removed`);
  }
}
