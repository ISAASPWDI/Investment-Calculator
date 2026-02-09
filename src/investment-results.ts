interface InvestmentResults{
    year: number[];
    investmentValue: number[]
    interest: number[];
    totalInterest: number[];
    investedCapital: number[];
}

export function getInvestmentResults(initialValue: number, annualValue: number, expectedValue: number, duration: number) :  InvestmentResults{
    let valueForResults: InvestmentResults = {
        year: [],
        investmentValue: [],
        interest: [],
        totalInterest: [],
        investedCapital: []
    };
    let investedCapital = initialValue;
    let totalInterest = 0;

    for ( let i = 1; i <= duration; i++) {
        let interest =  investedCapital * ( expectedValue / 100 );
        let investmentValue = investedCapital + annualValue + interest;
        investedCapital += annualValue;
        totalInterest +=  interest
        let accumulativeInterest = investmentValue * ( expectedValue / 100 ) 


        valueForResults.year.push(i);
        valueForResults.investmentValue.push(investmentValue);
        valueForResults.interest.push(accumulativeInterest);
        valueForResults.totalInterest.push(totalInterest);
        valueForResults.investedCapital.push(investedCapital);
    }

return {
    year: valueForResults.year,
    investmentValue: valueForResults.investmentValue,
    interest: valueForResults.interest,
    totalInterest: valueForResults.totalInterest,
    investedCapital: valueForResults.investedCapital
};
}