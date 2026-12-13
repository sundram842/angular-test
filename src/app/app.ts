import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-project');

  sortBy = 2;
  order = 3

  constructor(private router:Router){}

  goToProducts() {
  // this.router.navigate(['/products'], {
  //   // skipLocationChange: true
  //   replaceUrl:true
  // });

  this.router.navigate(['/products'], {
    queryParams: {
      sort: this.sortBy,
      order: this.order
    },
    queryParamsHandling: 'replace'
  });

}
}
