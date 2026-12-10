export type Question = Record<string, unknown>;

export class feedbackService {
    questions: Question[] = [];

    getQuestions(): Question[] {
        return this.questions;
    }
}