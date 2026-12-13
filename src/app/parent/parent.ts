import { Component, OnInit } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements OnInit {
 

  name ='Sundram';

  receiveMessage(message:string){
     console.log(message);
     
  }

  messageChange(){
    this.name = "Abhishek"
  }

   ngOnInit(): void {
    console.log("i am on init");
    
  }

}
