"use strict";

function solveEquation(a, b, c) {
  const discriminant = b ** 2 - 4 * a * c;

  if (discriminant < 0) {
    return [];
  }

  if (discriminant === 0) {
    return [-b / (2 * a)];
  }

  const sqrtDiscriminant = Math.sqrt(discriminant);
  return [
    (-b + sqrtDiscriminant) / (2 * a),
    (-b - sqrtDiscriminant) / (2 * a),
  ];
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  const principal = amount - contribution;
  const monthlyRate = percent / 100 / 12;

  if (monthlyRate === 0) {
    return Number(principal.toFixed(2));
  }

  const growth = (1 + monthlyRate) ** countMonths;
  const monthlyPayment = principal * (monthlyRate + monthlyRate / (growth - 1));
  return Number((monthlyPayment * countMonths).toFixed(2));
}
