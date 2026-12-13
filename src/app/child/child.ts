import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnChanges {

  @Input() parentMessage!:string;

  @Output() sendData = new EventEmitter<string>();

  sendMessage(){
    this.sendData.emit('Hello from child');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes['parentMessage'].currentValue.toUpperCase());
    
  }

}
