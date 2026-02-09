import { Component, EventEmitter, inject, NgModule, Output } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { InvestmentResults } from "../investment-results/investment-results";

interface InvestmentModel {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number;
  duration: number;
}

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInputComponent {
  @Output() calculate = new EventEmitter<InvestmentModel>();
  initialInvestment=0;
  annualInvestment=0;
  expectedReturn=0;
  duration = 0;
  // investmentModel!: InvestmentModel;
  
  get onCalculate(){
    this.calculate.emit();
    console.log("valor enviado ?");
    return 0;
  }
}
