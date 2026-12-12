import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import  {Highlight} from '../highlight'
interface Product {
  id:number
  name:string | null
  price:number
}
@Component({
  selector: 'app-diractive',
  imports: [CommonModule,Highlight],
  templateUrl: './diractive.html',
  styleUrl: './diractive.css',
})


export class Diractive {
 isLoggedIn: boolean = false;

 marks: number = 75;

  fruits:string[] = ['Apple', 'Banana', 'Mango'];

   products:Product[] = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Mobile', price: 20000 },
    { id: 3, name: 'Headphone', price: 2000 }
  ];


  items : string[] | null = null;
  

   role: string = 'admin';

    isActive: boolean = true;

    textColor: string = 'blue';


}
