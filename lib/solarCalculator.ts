/**
 * Solar savings calculation logic (not UI layout).
 * To change formulas: edit constants below (TARIFF_PER_KWH, SYSTEM_COST_PER_KW, etc.).
 * For calculator images and sizes → components/SolarCalculator.tsx
 */
export type PropertyType = "home" | "commercial";

export interface CalculatorInput {
  monthlyBill: number;
  propertyType: PropertyType;
  state: string;
  roofArea: number;
}

export interface CalculatorResult {
  yearlySavings: number;
  monthlySavings: number;
  systemSizeKw: number;
  total25YearSavings: number;
  co2ReductionTons: number;
  paybackYears: number;
  savingsAfterPayback: number;
  projectionData: { year: number; cumulative: number }[];
}

const STATE_SUN_HOURS: Record<string, number> = {
  Maharashtra: 5.2,
  Gujarat: 5.5,
  Rajasthan: 5.8,
  "Madhya Pradesh": 5.3,
  Karnataka: 5.1,
  "Tamil Nadu": 5.0,
  "Uttar Pradesh": 5.0,
  Delhi: 5.0,
  Punjab: 5.2,
  Kerala: 4.8,
  "West Bengal": 4.7,
  "Andhra Pradesh": 5.4,
  Telangana: 5.3,
  default: 5.0,
};

const TARIFF_PER_KWH = 8.5;
const PANEL_WATTS_PER_SQFT = 10;
const SYSTEM_COST_PER_KW = 55000;
const CO2_KG_PER_KWH = 0.82;

export function calculateSolarSavings(input: CalculatorInput): CalculatorResult {
  const sunHours =
    STATE_SUN_HOURS[input.state] ?? STATE_SUN_HOURS.default;
  const commercialMultiplier = input.propertyType === "commercial" ? 1.15 : 1;

  const monthlyConsumptionKwh =
    (input.monthlyBill / TARIFF_PER_KWH) * commercialMultiplier;

  const maxSystemKw = (input.roofArea * PANEL_WATTS_PER_SQFT) / 1000;
  const requiredSystemKw = (monthlyConsumptionKwh * 12) / (sunHours * 365 * 0.75);
  const systemSizeKw = Math.min(
    Math.max(Math.round(requiredSystemKw * 10) / 10, 1),
    Math.max(Math.round(maxSystemKw * 10) / 10, 1),
  );

  const annualGeneration = systemSizeKw * sunHours * 365 * 0.75;
  const yearlySavings = Math.round(annualGeneration * TARIFF_PER_KWH);
  const monthlySavings = Math.round(yearlySavings / 12);

  const systemCost = systemSizeKw * SYSTEM_COST_PER_KW;
  const paybackYears =
    yearlySavings > 0
      ? Math.round((systemCost / yearlySavings) * 10) / 10
      : 0;

  const total25YearSavings = Math.round(yearlySavings * 25 * 0.92);
  const co2ReductionTons =
    Math.round(((annualGeneration * CO2_KG_PER_KWH) / 1000) * 10) / 10;

  const projectionData: { year: number; cumulative: number }[] = [];
  let cumulative = 0;
  for (let year = 0; year <= 25; year += 5) {
    if (year === 0) {
      projectionData.push({ year: 0, cumulative: 0 });
    } else {
      cumulative += yearlySavings * 5 * Math.pow(0.995, year);
      projectionData.push({ year, cumulative: Math.round(cumulative) });
    }
  }

  const savingsAfterPayback = Math.round(
    Math.max(0, 25 - paybackYears) * yearlySavings * 0.92,
  );

  return {
    yearlySavings,
    monthlySavings,
    systemSizeKw,
    total25YearSavings,
    co2ReductionTons,
    paybackYears,
    savingsAfterPayback,
    projectionData,
  };
}

/** Slider fill 0–100 for CSS var --slider-fill on .calc-slider */
export function sliderFillPercent(
  value: number,
  min: number,
  max: number,
): number {
  if (max <= min) return 0;
  return Math.round(((value - min) / (max - min)) * 100);
}

export function formatIndianCurrency(value: number): string {
  return value.toLocaleString("en-IN");
}

export function formatIndianCurrencyLakhs(value: number): string {
  const lakhs = value / 100000;
  if (lakhs >= 1) {
    return `₹${lakhs.toFixed(lakhs % 1 === 0 ? 0 : 1)} L`;
  }
  return `₹${formatIndianCurrency(value)}`;
}
