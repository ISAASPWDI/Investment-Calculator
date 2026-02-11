import { Component, Input } from '@angular/core';
import { InvestmentResultsInterface } from '../../investment-results';

@Component({
  selector: 'app-investment-results',
  imports: [],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.css',
})
export class InvestmentResults {
  

  @Input() investmentResults!: InvestmentResultsInterface[];
}
