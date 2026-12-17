import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { GradeColorDirective } from '../../directives/grade-color.directive';

@Component({
  selector: 'app-student-detail',
  imports: [RouterLink, GradeColorDirective],
  templateUrl: './student-detail.html',
})
export class StudentDetail {
  /** The ":id" route parameter, bound automatically (withComponentInputBinding). */
  @Input() id = '';

  private readonly studentService = inject(StudentService);

  protected get student() {
    return this.studentService.getById(Number(this.id));
  }
}
