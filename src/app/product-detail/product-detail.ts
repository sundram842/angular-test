import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {

  constructor(private activateRoute:ActivatedRoute){

  }
  ngOnInit(): void {
    this.activateRoute.paramMap.subscribe((pram)=>{
      
   console.log(pram.get('id'));
         
    })

    this.activateRoute.queryParamMap.subscribe((qPram)=>{
      console.log('qPram',qPram.get('page1'));

      
    })

    
  }



}
