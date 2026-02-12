import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header';
import { UserInputComponent } from './user-input/user-input';

import { getInvestmentResults } from '../investment-results';
import { InvestmentResults } from "./investment-results/investment-results";
import { InvestmentInputValues, InvestmentResultsInterface } from './investment.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserInputComponent, InvestmentResults],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = signal('Investment Calculator');
  investmentResults!: InvestmentResultsInterface[];



  onCalculate(inputValues: InvestmentInputValues) {
    console.log(inputValues.duration);

    this.investmentResults = getInvestmentResults(inputValues);
    console.log(this.investmentResults);

  }
  get values() {
    return this.investmentResults;
  }
}
