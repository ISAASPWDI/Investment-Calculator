export interface InvestmentResultsInterface {
    year: number;
    investmentValue: number
    interest: number
    totalInterest: number
    investedCapital: number
}
export interface InvestmentInputValues {
    initialValue: number;
    annualValue: number;
    expectedValue: number;
    duration: number;
}