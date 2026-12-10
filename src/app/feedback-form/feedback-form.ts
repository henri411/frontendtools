import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { QuestionsService } from '../services/QuestionsService';


@Component({
  selector: 'app-feedback-form',
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  styleUrl: './feedback-form.css',
  templateUrl: './feedback-form.html',
})
export class FeedbackForm {
  router = inject(Router);
  fbService: QuestionsService = inject(QuestionsService);
  qText="";

  onSubmit(e: any) {

    console.log("onSubmit - qText: " + e.value.qText);
    console.log(e.controls['qText'].status);
    this.fbService.saveQuestion(this.qText);
    
    this.router.navigate(['feedback']);
  }
}