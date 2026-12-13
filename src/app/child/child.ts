import { AfterContentChecked, AfterContentInit, Component, ContentChild, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ɵEmptyOutletComponent } from '@angular/router';

@Component({
  selector: 'app-child',
  imports: [ɵEmptyOutletComponent,FormsModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnChanges, OnInit, AfterContentInit, AfterContentChecked {




  @Input() parentMessage!: string;

  @Input() productForChild!: string[];

  @Output() sendData = new EventEmitter<string>();

  @ContentChild('pMessage') pMessage!: ElementRef;

  productName = 'Laptop'


  ngAfterContentInit(): void {
    console.log("message", this.pMessage.nativeElement.textContent);
  }

  ngAfterContentChecked(): void {
    console.log("Contain is change");

  }

  ngOnInit(): void {
    // console.log("message",this.pMessage);

  }

  sendMessage() {
    this.sendData.emit('Hello from child');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes['parentMessage']?.currentValue?.toUpperCase());
    console.log(changes['productForChild']?.currentValue);

  }



}
