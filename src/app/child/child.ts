import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Child2 } from '../child2/child2';

@Component({
  selector: 'app-child',
  imports: [Child2],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnChanges {
 
 
  @Input() parentMessage!:string;

   ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    this.parentMessage = changes['parentMessage'].currentValue
    // this.parentMessage = change
    
  }

  
}
