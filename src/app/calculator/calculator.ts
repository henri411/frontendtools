import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatGridListModule} from '@angular/material/grid-list';

@Component({
  imports: [MatButtonModule, MatGridListModule],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
buttons: string[] = ['7', '8', '9', '/', '4', '5', '6', '*','1', '2', '3', '-', '0', 'c', '=', '+'];
displayValue: string = '';


addValue(value: string) {
  const operators = ['+', '-', '*', '/'];
  if (operators.includes(value)) {
    const lastChar = this.displayValue.slice(-1);

    if (!/[0-9]/.test(lastChar)) {
      return;
    }
  }

  this.displayValue += value;
  if (value === 'c') {
    this.displayValue = '';
  }
  if(value === '=') {
    this.displayValue = eval(this.displayValue.slice(0, -1));
  }
}
}
//result: string = 'Data Binding'; ???
