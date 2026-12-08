import type { Operator } from "../types/operator.type.ts";

export interface CalculationRequest {
  inputOne: number;
  inputTwo: number;
  operator: Operator;
}

export interface CalculationResult extends CalculationRequest {
  result: number;
}
