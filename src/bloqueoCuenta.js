function calcularBloqueo(intentosFallidos, minutosTranscurridos) {
  if (intentosFallidos < 0) {
    throw new Error('Los intentos no pueden ser negativos');
  }
  if (minutosTranscurridos < 0) {
    throw new Error('Los minutos no pueden ser negativos');
  }
  if (intentosFallidos >= 5 && minutosTranscurridos < 15) {
    return { bloqueada: true, minutosRestantes: 15 - minutosTranscurridos };
  }
  return { bloqueada: false, minutosRestantes: 0 };
}

module.exports = { calcularBloqueo };
