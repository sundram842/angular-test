import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  constructor(){
     this.updateName()
  }

  // public name:string = "Sundram";
   name = signal<string>("sundram");

  updateName(){
    this.name.set("Abhishek")
    this.name.update((x)=> 'something')
  }

  label = signal('Close dialog');
columnCount = signal(2);


}
