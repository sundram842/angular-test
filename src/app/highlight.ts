import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  constructor(
    private el:ElementRef,
    private renderer:Renderer2

  ) {}

  @HostListener('mouseenter')
  onMouseEnter(){
    console.log("Mouse Enter");

    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      'yellow'
    )    
  }

   @HostListener('mouseleave')
   onMouseLeave(){
     this.renderer.removeStyle(
      this.el.nativeElement,
      'background-color',
    )    
   }


}
