import { Component, OnInit } from '@angular/core';
import { Aut } from '../service/aut';

@Component({
  selector: 'app-event-table',
  imports: [],
  templateUrl: './event-table.html',
  styleUrl: './event-table.css',
})
export class EventTable implements OnInit {

  constructor(private auth:Aut){}

  ngOnInit(): void {
    this.getEventList()
  }

  getEventList(){
    this.auth.getEventList().subscribe((res)=>{
      console.log(res);
      
    })

  }

}
