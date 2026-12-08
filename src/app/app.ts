import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import { Toolbar } from './toolbar/toolbar';

@Component({
  imports: [RouterOutlet, MatIcon, MatToolbarModule, Toolbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontendtools');
}
