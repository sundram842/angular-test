import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Highlight} from '../highlight'

interface Products {
  id:number
  name:string
  price:number
}

@Component({
  selector: 'app-directives',
  imports: [CommonModule, FormsModule, Highlight],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {

  // component 

  // structure - *ngIf,  *ngFor , ngSwitch  @if() {

  // }

  // Attribute - ngClass, ngStyle, Custom directive

  // *ngIf

  constructor(){
    // setTimeout(()=>{
    //  this.role = 'user'
    // }, 3000)
  }

  isLoggedIn: boolean = false;

  marks: number = 6;

  fruit: string[] = [];

  role:string = "";

  roleArray:string[] = ['admin', 'user', ]

  products:Products[] = [
    {
      id: 1, name: 'Laptop', price: 50000
    },
    {
      id: 2, name: 'Mobile', price: 2000
    },
    {
      id: 3, name: 'Headphone', price: 1000
    }
  ]

  removeProduct(){
    this.products.shift(); 
  }

  updateRole(){
    this.role = 'user'
  }

  isActive:boolean = true;

  textColor:string = 'blue'

  


  // trackeBy(index:number,fruit:string){
  //     return fruit
  // }






}
