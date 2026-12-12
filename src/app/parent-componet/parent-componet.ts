import { Component } from '@angular/core';
import { ChildComponet } from '../child-componet/child-componet';

@Component({
  selector: 'app-parent-componet',
  imports: [ChildComponet],
  templateUrl: './parent-componet.html',
  styleUrl: './parent-componet.css',
})
export class ParentComponet {
  userName = {
    name: "sundram",
    age: 25
  };

  updateName() {
    this.userName.name = 'Abhishek';
  }

   receiveMessage(data: string) {
    console.log(data);
    
  }
}
