import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Student {
  name:string | null,
  age:number
}

@Component({
  selector: 'app-test-1',
  imports: [FormsModule,CommonModule],
  templateUrl: './test-1.html',
  styleUrl: './test-1.css',
})

export class Test1 {

  //  data binding

  isAdmin:boolean = false;

  inputType = 'number'



  // property binding

  //  Event binding

  //  tow way  binding


    // interpolation

  name1:string | null = null;
  name2 = "A"
  name3 = "B"
  name4 = "D"


  
  student:Student[] | null = [
    {
      name:null,
      age:25
    }

  ]

  stuName = signal<Student[]>([
    {
      name:"sundram",
      age:25
    }

  ]);

  count = signal<number>(0);

 increment(){

  this.count.update((x)=> x+1)

 }
 decrement(){
  this.count.update((x)=> x-1)
 }


  changeName(){
    // this.name.set('Abhishek')
  }







  

}
