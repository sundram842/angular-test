import { Component, DoCheck, OnInit } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements OnInit,DoCheck {

  
  ngDoCheck(): void {
    console.log("do check call");
    
  }

  name = "sundram";

  ngOnInit(): void {
    console.log("Hi i am ngOnInti");
    
  }

  changeName(){
    this.name = "Abhishek"
  }

}
