import { Directive, HostBinding, Input, OnChanges } from '@angular/core';

/**
 * ATTRIBUTE DIRECTIVE + LIFECYCLE (ngOnChanges)
 * Adds a CSS class to its host based on the grade value: green / orange / red.
 *
 * Usage: <span [appGradeColor]="student.grade">88%</span>
 */
@Directive({ selector: '[appGradeColor]' })
export class GradeColorDirective implements OnChanges {
  @Input({ alias: 'appGradeColor', required: true }) grade = 0;

  @HostBinding('class.grade-high') isHigh = false;
  @HostBinding('class.grade-mid') isMid = false;
  @HostBinding('class.grade-low') isLow = false;

  // Runs every time the bound grade value changes.
  ngOnChanges(): void {
    this.isHigh = this.grade >= 75;
    this.isMid = this.grade >= 50 && this.grade < 75;
    this.isLow = this.grade < 50;
  }
}
