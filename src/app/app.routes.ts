import { Routes } from '@angular/router';
/*import { HelloWorld } from './hello-world/hello-world';*/
import { PageNotFound } from './page-not-found/page-not-found';
import { Calculator } from './calculator/calculator';
import { ReactiveForm } from './reactive-form/reactive-form';
import { Feedback } from './feedback/feedback';
import { FeedbackForm } from './feedback-form/feedback-form';
import { CharacterList } from './character-list/character-list';
import { Login } from './login/login';
import { AdminPage } from './admin-page/admin-page';
import { authGuard } from './services/auth-guard';
import { Frontendtentti } from './frontendtentti/frontendtentti';
import { Templatedriven } from './templatedriven/templatedriven';

export const routes: Routes = [
  {path: '', redirectTo: '/reactive-form', pathMatch: 'full'}, // Empty path
  {path: 'templatedriven', component: Templatedriven}, // Template Driven Form path
  {path: 'reactive-form', component: ReactiveForm}, // Reactive Form path
  {path: 'calculator', component: Calculator}, // Calculator path
  {path: 'feedback', component: Feedback}, // Feedback path
  {path: 'feedback-form', component: FeedbackForm}, // Feedback Form path
  {path: 'character-list',component: CharacterList}, // Character List path
  {path: 'login', component: Login}, // Login path
  {path:'admin',component: AdminPage,canActivate: [authGuard]}, // Admin path
  {path:'frontendtentti',component: Frontendtentti},
  {path: '**', component: PageNotFound},
];
