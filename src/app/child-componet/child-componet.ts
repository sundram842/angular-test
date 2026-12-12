import { Component, EventEmitter, input, Input, Output } from '@angular/core';
interface UserName {
  name: string,
  age: number
}

@Component({
  selector: 'app-child-componet',
  imports: [],
  templateUrl: './child-componet.html',
  styleUrl: './child-componet.css',
})
export class ChildComponet {
  // old version
  //  @Input() name!:UserName;
  //  new version
  name = input.required<UserName>();

  @Output() sendData = new EventEmitter<string>();

  sendMessage() {
    this.sendData.emit('Hello from Child');
  }
}
