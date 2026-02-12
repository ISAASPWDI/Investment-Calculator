import { Component, EventEmitter, inject, NgModule, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInputValues } from '../investment.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInputComponent {
  @Output() calculate = new EventEmitter<InvestmentInputValues>();
  initialInvestment = 10000;
  annualInvestment = 100;
  expectedReturn = 6;
  duration = 12;


  onCalculate() {
    this.calculate.emit({
      initialValue: this.initialInvestment,
      annualValue: this.annualInvestment,
      expectedValue: this.expectedReturn,
      duration: this.duration
    });
    console.log("valor enviado ?");
    this.cleanForm();
    console.log("valor limpiado");
    
  }

  cleanForm() {
    this.initialInvestment = 0;
    this.annualInvestment = 0;
    this.expectedReturn = 0;
    this.duration = 0;
  }
}
