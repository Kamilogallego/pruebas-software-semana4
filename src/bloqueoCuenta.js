/**
 * Regla de negocio: la cuenta se bloquea temporalmente después de
 * MAX_INTENTOS_FALLIDOS intentos fallidos consecutivos, durante
 * MINUTOS_DE_BLOQUEO minutos.
 */
const MAX_INTENTOS_FALLIDOS = 5;
const MINUTOS_DE_BLOQUEO = 15;

const SIN_BLOQUEO = Object.freeze({ bloqueada: false, minutosRestantes: 0 });

function validarNoNegativo(valor, mensaje) {
  if (valor < 0) {
    throw new Error(mensaje);
  }
}

/**
 * Calcula el estado de bloqueo de una cuenta.
 *
 * @param {number} intentosFallidos      Intentos fallidos consecutivos.
 * @param {number} minutosTranscurridos  Minutos desde el último intento fallido.
 * @returns {{ bloqueada: boolean, minutosRestantes: number }}
 */
function calcularBloqueo(intentosFallidos, minutosTranscurridos) {
  validarNoNegativo(intentosFallidos, 'Los intentos no pueden ser negativos');
  validarNoNegativo(minutosTranscurridos, 'Los minutos no pueden ser negativos');

  const alcanzoElLimite = intentosFallidos >= MAX_INTENTOS_FALLIDOS;
  const minutosRestantes = MINUTOS_DE_BLOQUEO - minutosTranscurridos;

  if (!alcanzoElLimite || minutosRestantes <= 0) {
    return { ...SIN_BLOQUEO };
  }

  return { bloqueada: true, minutosRestantes };
}

module.exports = { calcularBloqueo, MAX_INTENTOS_FALLIDOS, MINUTOS_DE_BLOQUEO };
