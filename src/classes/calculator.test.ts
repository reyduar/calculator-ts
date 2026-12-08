// Importamos las funciones de Jest que vamos a usar:
// - describe: agrupa tests relacionados bajo un mismo nombre.
// - test: define un caso de prueba individual.
// - expect: permite verificar que un valor cumple lo que esperamos.
import { describe, expect, test } from "@jest/globals";

// Importamos la clase que queremos probar.
import { Calculator } from "./calculator.ts";

// "describe" agrupa todos los tests de la clase Calculator.
// En la salida de Jest vas a ver este nombre como título del grupo.
describe("Calculator", () => {
  // Creamos una instancia de la calculadora que usan todos los tests.
  const calculator = new Calculator();

  // Cada test sigue el patrón AAA:
  // 1. Arrange (preparar): definimos los datos de entrada.
  // 2. Act (ejecutar): llamamos al método que queremos probar.
  // 3. Assert (verificar): comprobamos que el resultado es el esperado.

  test("suma dos números", () => {
    // Preparar: los números y el operador de la suma.
    const request = { inputOne: 2, inputTwo: 3, operator: "+" as const };

    // Ejecutar: le pedimos a la calculadora que haga la operación.
    const result = calculator.executeOperation(request);

    // Verificar: "toBe" compara que el resultado sea exactamente 5.
    expect(result).toBe(5);
  });

  test("resta dos números", () => {
    // Preparar
    const request = { inputOne: 10, inputTwo: 4, operator: "-" as const };

    // Ejecutar
    const result = calculator.executeOperation(request);

    // Verificar
    expect(result).toBe(6);
  });

  test("multiplica dos números", () => {
    // Preparar
    const request = { inputOne: 6, inputTwo: 7, operator: "*" as const };

    // Ejecutar
    const result = calculator.executeOperation(request);

    // Verificar
    expect(result).toBe(42);
  });

  test("divide dos números", () => {
    // Preparar
    const request = { inputOne: 20, inputTwo: 4, operator: "/" as const };

    // Ejecutar
    const result = calculator.executeOperation(request);

    // Verificar
    expect(result).toBe(5);
  });

  test("lanza un error al dividir por cero", () => {
    // Preparar: el divisor es 0, un caso que la calculadora debe rechazar.
    const request = { inputOne: 10, inputTwo: 0, operator: "/" as const };

    // Ejecutar y verificar: cuando esperamos un error, envolvemos la llamada
    // en una función flecha. Así Jest puede ejecutarla y capturar el error
    // en lugar de que el test se rompa.
    expect(() => calculator.executeOperation(request)).toThrow(
      "Cannot divide by zero",
    );
  });
});
