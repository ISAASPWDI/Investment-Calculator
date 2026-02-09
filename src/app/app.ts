import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header';
import { UserInputComponent } from './user-input/user-input';

import { getInvestmentResults } from '../investment-results';
import { InvestmentResults } from './investment-results/investment-results';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserInputComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = signal('Investment Calculator');
  investmentResults!: InvestmentResults;
  onCalculate(initialValue: number, annualValue: number, expectedValue: number, duration: number){
    this.investmentResults = getInvestmentResults(initialValue, annualValue, expectedValue, duration);
    console.log(this.investmentResults);
    
  }
  get values(){
    return this.investmentResults;
  }
}
