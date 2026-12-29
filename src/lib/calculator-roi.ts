export const calculatorRoiAssumptions = {
  conversionLift: 0.008,
  qualifiedInquiryShare: 0.35,
  contributionMargin: 0.22,
  moduleCostRub: 12_000,
} as const;

export type CalculatorRoiEstimate = {
  extraInquiries: number;
  estimatedMonthlyContributionRub: number;
  paybackMonths: number;
};

export function calculateCalculatorRoi(
  monthlyVisitors: number,
  averageOrderRub: number,
): CalculatorRoiEstimate {
  const extraInquiries = Math.round(monthlyVisitors * calculatorRoiAssumptions.conversionLift);
  const estimatedMonthlyContributionRub = extraInquiries
    * calculatorRoiAssumptions.qualifiedInquiryShare
    * averageOrderRub
    * calculatorRoiAssumptions.contributionMargin;
  const paybackMonths = Math.max(
    1,
    Math.ceil(calculatorRoiAssumptions.moduleCostRub / Math.max(estimatedMonthlyContributionRub, 1)),
  );

  return { extraInquiries, estimatedMonthlyContributionRub, paybackMonths };
}
