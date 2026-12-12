import { Directive, ElementRef, HostListener, inject, Renderer2 } from '@angular/core';
@Directive({
  selector: '[appHighlight]',
   host: {
    '(focus)': 'onMouseEnter()',
    '(blur)': 'onMouseLeave()'
  }
})
export class Highlight {

  // constructor(
  //   private el: ElementRef,
  //   private renderer: Renderer2
  // ) { }

  // @HostListener('mouseenter')
  // onMouseEnter() {
  //   this.renderer.setStyle(
  //     this.el.nativeElement,
  //     'background-color',
  //     'yellow'
  //   );
  // }

  // @HostListener('mouseleave')
  // onMouseLeave() {
  //   this.renderer.removeStyle(
  //     this.el.nativeElement,
  //     'background-color'
  //   );
  // }


   private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  onMouseEnter() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      'yellow'
    );
  }

  onMouseLeave() {
    this.renderer.removeStyle(
      this.el.nativeElement,
      'background-color'
    );
  }


}
