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

export function getInvestmentResults(inputValues: InvestmentInputValues): InvestmentResultsInterface[] {
    const { initialValue, annualValue, expectedValue, duration } = inputValues;
    let valueForResults: InvestmentResultsInterface[] = [];
    let investmentValue = initialValue;
    let investedCapital = initialValue;
    let totalInterest = 0;

    for (let i = 1; i <= duration; i++) {
        const interestEarnedInYear = investmentValue * (expectedValue / 100);

        investmentValue += interestEarnedInYear + annualValue;

        investedCapital += annualValue;
        totalInterest += interestEarnedInYear;

        valueForResults.push({
            year: i,
            investmentValue: investmentValue,
            interest: interestEarnedInYear,
            totalInterest: totalInterest,
            investedCapital: investedCapital
        });
    }

    return valueForResults;
}