import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hooks',
  imports: [],
  templateUrl: './hooks.html',
  styleUrl: './hooks.css',
})
export class Hooks implements OnInit {


  ngOnInit(): void {
    console.log("Hi i am onInit");
    
  }

  constructor(){
    console.log('HI i am constructor');
    
  }




  // constructor()  it is not hooks

  //ngOnChange() *
  // ngOnInit()  *

  // ngDoCheck()     
  // ngAfterContentInit()
  // ngAfterContentCheked()
  // ngAfterViewInit()   *
  // ngAfterViewChecked()
  // ngDestroy()  *

}
