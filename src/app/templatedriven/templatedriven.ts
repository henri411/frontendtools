import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';


@Component({
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
  ],
  selector: 'app-templatedriven',
  styleUrl: './templatedriven.css',
  templateUrl: './templatedriven.html',
})
export class Templatedriven {
  person: any = {};

  onSubmit(e: any) {
    console.log("onSubmit + firstName: " + e.value.firstName);
    console.log(e.controls['firstName'].status);
  }
}

