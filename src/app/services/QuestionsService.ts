import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class QuestionsService {
    questions: { question: string }[];

constructor() {
        this.questions = [{ question: 'kysymys1' },
            { question: 'kysymys2' },
            { question: 'kysymys3' }
        ];
    }
    saveQuestion(value:string){
        console.log("lisää"+value+"taulukkoon");
    }
    getQuestions(): { question: string }[] {
        return this.questions;
    }
}

