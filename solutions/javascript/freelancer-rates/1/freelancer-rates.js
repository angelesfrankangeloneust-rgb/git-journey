
export function dayRate(ratePerHour) {
  return ratePerHour * 8;
}

export function daysInBudget(budget, ratePerHour) {
  const dailyRate = dayRate(ratePerHour)
  return Math.floor(budget / dailyRate);
}

export function priceWithMonthlyDiscount(ratePerHour, numDays, discount) {
  const fullMonths = Math.floor(numDays / 22);
  const leftoverDays = numDays % 22;
  const monthlyRate = 22 * dayRate(ratePerHour) * (1 - discount);

  return Math.ceil(fullMonths * monthlyRate + leftoverDays * dayRate(ratePerHour));
}
