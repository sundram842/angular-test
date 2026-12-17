import { Injectable, signal } from '@angular/core';

/** Collects lifecycle-hook messages so they can be shown on screen (and in the console). */
@Injectable({ providedIn: 'root' })
export class LifecycleLogService {
  readonly entries = signal<string[]>([]);

  log(message: string): void {
    console.log(`[lifecycle] ${message}`);
    const time = new Date().toLocaleTimeString();
    // Hooks run during change detection; defer the UI update until that pass has finished.
    queueMicrotask(() => this.entries.update((list) => [`${time}  ${message}`, ...list].slice(0, 40)));
  }

  clear(): void {
    this.entries.set([]);
  }
}
