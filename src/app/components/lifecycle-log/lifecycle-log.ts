import { Component, inject } from '@angular/core';
import { LifecycleLogService } from '../../services/lifecycle-log.service';

/** Shows the lifecycle hook messages written by StudentCard. */
@Component({
  selector: 'app-lifecycle-log',
  template: `
    <div class="card log-panel">
      <div class="card-head">
        <h3>Lifecycle log</h3>
        <button type="button" class="secondary small" (click)="log.clear()">Clear</button>
      </div>
      @for (entry of log.entries(); track $index) {
        <div class="log-entry">{{ entry }}</div>
      } @empty {
        <p class="muted">No events yet. Search, toggle the cards, or click “+5 Grade”.</p>
      }
    </div>
  `,
})
export class LifecycleLog {
  protected readonly log = inject(LifecycleLogService);
}
