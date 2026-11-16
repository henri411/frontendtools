import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-page-not-found',
  styleUrl: './page-not-found.css',
  templateUrl: './page-not-found.html',
})
export class PageNotFound {
  selfdestruct() {
    console.log('Self-destruct initiated');
    // Implementation for self-destruct functionality
  } 

}
