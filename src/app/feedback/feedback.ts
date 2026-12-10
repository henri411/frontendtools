import { Component,inject } from '@angular/core';
import { MatSliderModule } from '@angular/material/slider';
//import { feedbackService } from './services/feedbackService';
//import { Question } from './models/question';
//import { questionsService } from '../services/questionsService';

@Component({
 selector: 'app-feedback',
 imports: [MatSliderModule],
 templateUrl: './feedback.html',
 styleUrl: './feedback.css'
})
export class Feedback {
  title ='anna palautetta';

  //private qData = inject(feedbackService);
  //questions: Array<Question>;

  /*
  questions:array<Question> = [new question('kysymys1'),
  new question('kysymys2'),
  new question('kysymys3'),
  new question('kysymys4'),
  new question('kysymys5')];
 

  constructor() {
    this.questions = this.qData.getQuestions();
  }
}

 */
}