/**
 * Simplified German net-salary estimator (reference year 2025, employee share).
 * Income tax is computed by numerically integrating an approximate marginal-rate
 * schedule that mirrors §32a EStG (basic allowance 12,096 €, linear progression
 * 14%→24%→42%, Reichensteuer 45%). Results are indicative, not payroll-grade.
 */

export type TaxClass = 1 | 2 | 3 | 4 | 5 | 6;

export interface PayslipInput {
  annualGross: number; // € per year
  taxClass: TaxClass;
  children: number; // number of children (for nursing-care surcharge)
  churchTax: boolean;
}

export interface PayslipLine {
  label: string;
  de: string;
  amount: number; // per month, negative for deductions
}

export interface Payslip {
  monthlyGross: number;
  lines: PayslipLine[];
  taxMonthly: number;
  socialMonthly: number;
  netMonthly: number;
  netAnnual: number;
  netPct: number;
}

const GFB = 12096; // basic allowance 2025

/** Approximate marginal income-tax rate at annual taxable income x (single, class 1/2/4). */
function marginalRate(x: number): number {
  if (x <= GFB) return 0;
  if (x <= 17430) {
    // linear 14% → 24%
    return 0.14 + ((x - GFB) / (17430 - GFB)) * 0.1;
  }
  if (x <= 68430) {
    // linear 24% → 42%
    return 0.24 + ((x - 17430) / (68430 - 17430)) * 0.18;
  }
  if (x <= 277825) return 0.42;
  return 0.45;
}

/** Annual income tax for class 1/2/4 via numerical integration. */
function incomeTaxSingle(annual: number): number {
  if (annual <= GFB) return 0;
  const steps = 4000;
  const h = (annual - GFB) / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    sum += marginalRate(GFB + h * (i + 0.5));
  }
  return sum * h;
}

/** Rough multiplier for tax classes 3 and 5 (splitting approximation). */
function classFactor(cls: TaxClass): number {
  switch (cls) {
    case 3:
      return 0.55; // higher earner of a married couple: much less monthly wage tax
    case 5:
      return 1.75; // lower earner: much more withheld monthly
    case 6:
      return 1.35; // second job: no allowance
    default:
      return 1; // 1, 2, 4 behave the same for this estimate
  }
}

// 2025 reference values (unified contribution ceilings)
const CEILING_HEALTH = 66150; // health & nursing care
const CEILING_PENSION = 96600; // pension & unemployment

const RATES = {
  health: (0.146 + 0.025) / 2, // employee share incl. average Zusatzbeitrag
  pension: 0.186 / 2,
  unemployment: 0.026 / 2,
  careBase: 0.036,
  careChildlessSurcharge: 0.006,
  carePerExtraChildDiscount: 0.0025,
};

export function careRate(children: number): number {
  // employee share: half of the total rate; childless pay the full surcharge alone
  if (children === 0) return RATES.careBase / 2 + RATES.careChildlessSurcharge;
  const total = Math.max(RATES.careBase - RATES.carePerExtraChildDiscount * (children - 1), 0.0285);
  return total / 2;
}

export function calcPayslip(input: PayslipInput): Payslip {
  const grossA = Math.max(0, input.annualGross);
  const monthlyGross = grossA / 12;

  // Social contributions (employee shares, capped)
  const healthBase = Math.min(grossA, CEILING_HEALTH);
  const pensionBase = Math.min(grossA, CEILING_PENSION);
  const health = healthBase * RATES.health;
  const care = healthBase * careRate(input.children);
  const pension = pensionBase * RATES.pension;
  const unemployment = pensionBase * RATES.unemployment;
  const social = health + care + pension + unemployment;

  // Wage tax on gross minus social flat (crude approximation of Werbungskosten/Sonderausgaben)
  const taxable = Math.max(0, grossA - social - 1230);
  let tax = incomeTaxSingle(taxable) * classFactor(input.taxClass);
  const church = input.churchTax ? tax * 0.09 : 0;
  tax += church;

  const netA = grossA - social - tax;
  const lines: PayslipLine[] = [
    { label: "Gross salary", de: "Bruttolohn", amount: monthlyGross },
    { label: "Health insurance", de: "Krankenversicherung", amount: -health / 12 },
    { label: "Nursing care insurance", de: "Pflegeversicherung", amount: -care / 12 },
    { label: "Pension insurance", de: "Rentenversicherung", amount: -pension / 12 },
    { label: "Unemployment insurance", de: "Arbeitslosenversicherung", amount: -unemployment / 12 },
    { label: `Wage tax${input.churchTax ? " + church tax" : ""}`, de: input.churchTax ? "Lohnsteuer + Kirchensteuer" : "Lohnsteuer", amount: -tax / 12 },
    { label: "Net salary", de: "Nettolohn", amount: netA / 12 },
  ];

  return {
    monthlyGross,
    lines,
    taxMonthly: tax / 12,
    socialMonthly: social / 12,
    netMonthly: netA / 12,
    netAnnual: netA,
    netPct: grossA > 0 ? Math.round((netA / grossA) * 100) : 0,
  };
}

export const fmtEur = (n: number) =>
  n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const fmtEur2 = (n: number) =>
  n.toLocaleString("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
