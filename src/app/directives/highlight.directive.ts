import { Directive, HostBinding, HostListener, Input } from '@angular/core';

/**
 * ATTRIBUTE DIRECTIVE
 * Changes the background colour of its host element while the mouse is over it.
 *
 * Usage: <div appHighlight="#eef4ff">...</div>   (no value = default colour)
 */
@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  @Input('appHighlight') highlightColor = '';

  @HostBinding('style.backgroundColor') backgroundColor = '';

  @HostListener('mouseenter') onMouseEnter() {
    this.backgroundColor = this.highlightColor || '#eef4ff';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.backgroundColor = '';
  }
}
