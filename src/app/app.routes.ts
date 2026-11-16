import { Routes } from '@angular/router';
import { HelloWorld } from './hello-world/hello-world';
import { PageNotFound } from './page-not-found/page-not-found';
import { Calculator } from './calculator/calculator';
import { ReactiveForm } from './reactive-form/reactive-form';

export const routes: Routes = [
  {path: '', redirectTo: '/calculator', pathMatch: 'full'}, // Empty path
  {path: '', component: HelloWorld}, // Empty path
  {path: 'calculator', component: Calculator}, // Calculator path
  {path: 'reactive-form', component: ReactiveForm}, // Reactive Form path
  {path: '**', component: PageNotFound}
];
