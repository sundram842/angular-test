import { AfterViewChecked, AfterViewInit, Component, DoCheck, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Child } from '../child/child';
import { single } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  imports: [Child,FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements OnInit, DoCheck,AfterViewInit,AfterViewChecked {
 


 

  name ='Sundram';

  inputValue = ""

  count:number = 0;

  @ViewChild('userName') userName!:ElementRef

  increaseCount(){
    this.count = this.count + 1
  }



  receiveMessage(message:string){
     console.log(message);
     
  }

  messageChange(){
    this.name = "Abhishek"
  }

   ngOnInit(): void {
    // console.log("userName", this.userName);
    
  }

  products:string[] = ['Laptop', 'Mobile'];

  addProduct(){
    // this.products.push('Some thing')
    this.products = [...this.products, 'Some thing']
  }


  ngDoCheck(): void {
    console.log("do check call");  
    // 
    
  }


    ngAfterViewInit(): void {
     console.log("userName", this.userName);
    //  this.userName.nativeElement.focus();
     
  }

   ngAfterViewChecked(): void {
    console.log("View check");
    
  }

}
