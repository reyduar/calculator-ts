import { Calculator } from "./classes/calculator.ts";

const firstNumber = 14;
const secondNumber = 28;
const operatorInput = "+";

const calculator = new Calculator();

const result = calculator.calculate({
  inputOne: firstNumber,
  inputTwo: secondNumber,
  operator: operatorInput,
});

console.log("Resultado:", result.result);
