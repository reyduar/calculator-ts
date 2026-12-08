import type {
  CalculationRequest,
  CalculationResult,
} from "../interfaces/calculation.interface.ts";
import type { CalculatorContract } from "../interfaces/calculator.interface.ts";

export class Calculator implements CalculatorContract {
  executeOperation(request: CalculationRequest): number {
    const { inputOne, inputTwo, operator } = request;
    switch (operator) {
      case "+":
        return inputOne + inputTwo;

      case "-":
        return inputOne - inputTwo;

      case "*":
        return inputOne * inputTwo;

      case "/":
        if (inputTwo === 0) {
          throw new Error("Cannot divide by zero");
        }

        return inputOne / inputTwo;

      default:
        return 0;
    }
  }

  calculate(request: CalculationRequest): CalculationResult {
    const result = this.executeOperation(request);
    return {
      ...request,
      result,
    };
  }
}
