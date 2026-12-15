import { Component, signal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-project');

  constructor(private route: Router) { }

  id: string = '12diwe63479821';

  getProduct() {
    this.route.navigate(['/product', this.id], {
      queryParams: {
        category1: 'mobile',
        page1: 2
      },
      queryParamsHandling: 'preserve'
    }
    )

  }

  getProduct1() {
    this.route.navigate(['/product', this.id], {
      queryParams: {
        category2: 'laptop',
        page2: 2
      },
      queryParamsHandling: 'preserve'
    }
    )

  }

  dashboard() {
    this.route.navigate(['/dashboard']
    )
  }

  pagefour() {
    this.route.navigate(['/404'],{
      skipLocationChange:true
    }
    )
  }
}
