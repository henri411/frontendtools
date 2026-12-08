import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  imports: [MatButtonModule],
  selector: 'app-page-not-found',
  styleUrl: './page-not-found.css',
  templateUrl: './page-not-found.html',
})
export class PageNotFound {
  router = inject(Router);

  selfdestruct() {
    console.log('Self-destruct initiated');
    // Implementation for self-destruct functionality
  }


  navigateToHome() {
    console.log('Navigating to home page');
    this.router.navigate(['']);
  }
}
