import type {
  CalculationRequest,
  CalculationResult,
} from "./calculation.interface.ts";

export interface CalculatorContract {
  calculate(request: CalculationRequest): CalculationResult;
}
