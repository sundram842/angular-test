import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-diractive',
  imports: [CommonModule],
  templateUrl: './diractive.html',
  styleUrl: './diractive.css',
})
export class Diractive {

  isActive: boolean = true;

}
