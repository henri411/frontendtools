import { Component, inject } from '@angular/core';
import { AuthenticationService } from '../services/authentication-service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AsyncPipe } from '@angular/common';


@Component({
  imports: [MatToolbar, MatIcon, MatToolbarModule, MatMenuModule, MatButtonModule, MatIconModule, RouterLink, RouterLinkActive, AsyncPipe],
  selector: 'app-toolbar',
  styleUrl: './toolbar.css',
  templateUrl: './toolbar.html',
})
export class Toolbar {
  
  title="frontendtools";

  private authService = inject(AuthenticationService);

  userEmail$ = this.authService.checkloggedIn();

  loginText: string ="Login";
  logoutText: string ="Logout";


}
