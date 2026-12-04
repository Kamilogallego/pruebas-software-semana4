const { calcularBloqueo } = require('../../src/bloqueoCuenta');

describe('calcularBloqueo: bloqueo de cuenta por intentos fallidos', () => {
  test('CP-02: 5 intentos fallidos consecutivos bloquean la cuenta por 15 minutos', () => {
    const resultado = calcularBloqueo(5, 0);

    expect(resultado.bloqueada).toBe(true);
    expect(resultado.minutosRestantes).toBeCloseTo(15, 5);
  });

  test('CP-03: 4 intentos fallidos (uno antes del límite) no bloquean la cuenta', () => {
    const resultado = calcularBloqueo(4, 0);

    expect(resultado.bloqueada).toBe(false);
    expect(resultado.minutosRestantes).toBeCloseTo(0, 5);
  });

  test('CP-04: con 14 minutos transcurridos la cuenta sigue bloqueada y falta 1 minuto', () => {
    const resultado = calcularBloqueo(5, 14);

    expect(resultado.bloqueada).toBe(true);
    expect(resultado.minutosRestantes).toBeCloseTo(1, 5);
  });

  test('CP-05: a los 15 minutos exactos la cuenta se desbloquea', () => {
    const resultado = calcularBloqueo(5, 15);

    expect(resultado.bloqueada).toBe(false);
    expect(resultado.minutosRestantes).toBeCloseTo(0, 5);
  });

  test('Límite con decimales: con 14.5 minutos transcurridos faltan 0.5 minutos', () => {
    const resultado = calcularBloqueo(5, 14.5);

    expect(resultado.bloqueada).toBe(true);
    expect(resultado.minutosRestantes).toBeCloseTo(0.5, 5);
  });

  test('CP-07: un número de intentos negativo lanza un error', () => {
    expect(() => calcularBloqueo(-1, 0)).toThrow('Los intentos no pueden ser negativos');
  });

  test('CP-08: minutos transcurridos negativos lanzan un error', () => {
    expect(() => calcularBloqueo(5, -3)).toThrow('Los minutos no pueden ser negativos');
  });
});
