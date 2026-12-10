import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication-service';

//ng generate c reactive_form powershelliin luoda komponentti

@Component({
  imports: [CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatSelectModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule],

  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  profileForm: FormGroup;

  private router = inject(Router);
  private authService = inject(AuthenticationService);


  constructor() {
    this.profileForm = new FormGroup({
      email: new FormControl('email', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
  }
  get email() {
    return this.profileForm.get('email');
  }
  get password() {
    return this.profileForm.get('password');
  }

  get accept() {
    return this.profileForm.get('accept');
  }
  onSubmit() {
    console.log('Email:', this.profileForm.value.email);
    console.log('Password:', this.profileForm.value.password);
    this.profileForm.reset();
  }
  cancelLogin() {
    console.log('Login canceled');
    this.router.navigate(['calculator']); // Navigate to the home page or any other desired route
  }
  loginWithGoogle() {
    console.log('Login with Google');
    // Implement Google login logic here
  }
  doLogin() {
    console.log("user email is " + this.profileForm.value.email);
    console.log("user password is " + this.profileForm.value.password);
    this.authService.login(this.profileForm.value.email, this.profileForm.value.password);
    //this.router.navigate(['calculator']);
  }
}