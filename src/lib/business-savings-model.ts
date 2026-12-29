export const BUSINESS_SAVINGS_ASSUMPTIONS = {
  minimumTeamSize: 3,
  maximumTeamSize: 30,
  cloudPricePerUserMonth: 1200,
  crmDevelopmentPrice: 39000,
  customHostingPerMonth: 400,
  horizonMonths: 36,
} as const;

export type SavingsPeriod = 12 | 24 | 36;

export function calculateBusinessSavings(teamSize: number) {
  const {
    cloudPricePerUserMonth,
    crmDevelopmentPrice,
    customHostingPerMonth,
  } = BUSINESS_SAVINGS_ASSUMPTIONS;
  const monthlyDifference = teamSize * cloudPricePerUserMonth - customHostingPerMonth;
  const breakEvenMonths = monthlyDifference > 0
    ? Math.ceil(crmDevelopmentPrice / monthlyDifference)
    : null;

  const periods: SavingsPeriod[] = [12, 24, 36];
  return {
    teamSize,
    monthlyCloudPrice: teamSize * cloudPricePerUserMonth,
    breakEvenMonths,
    periods: periods.map((months) => {
      const cloudTotal = teamSize * cloudPricePerUserMonth * months;
      const customTotal = crmDevelopmentPrice + customHostingPerMonth * months;
      return { months, cloudTotal, customTotal, difference: cloudTotal - customTotal };
    }),
  };
}
