const { calcularBloqueo, MAX_INTENTOS_FALLIDOS } = require('./bloqueoCuenta');

/**
 * Servicio de inicio de sesión que aplica la regla de bloqueo de cuenta.
 * El tiempo se recibe como "minuto actual" para poder probarlo sin relojes reales.
 */
class ServicioAcceso {
  constructor() {
    this.cuentas = new Map();
  }

  registrarCuenta(usuario, contrasena) {
    this.cuentas.set(usuario, {
      contrasena,
      intentosFallidos: 0,
      minutoUltimoFallo: null,
    });
  }

  estadoDeBloqueo(usuario, minutoActual) {
    const cuenta = this.obtenerCuenta(usuario);
    const minutosTranscurridos =
      cuenta.minutoUltimoFallo === null ? 0 : minutoActual - cuenta.minutoUltimoFallo;
    return calcularBloqueo(cuenta.intentosFallidos, minutosTranscurridos);
  }

  iniciarSesion(usuario, contrasena, minutoActual) {
    const cuenta = this.obtenerCuenta(usuario);
    const estado = this.estadoDeBloqueo(usuario, minutoActual);

    if (estado.bloqueada) {
      return {
        acceso: false,
        motivo: 'Cuenta bloqueada',
        minutosRestantes: estado.minutosRestantes,
      };
    }

    if (contrasena === cuenta.contrasena) {
      cuenta.intentosFallidos = 0;
      cuenta.minutoUltimoFallo = null;
      return { acceso: true, motivo: 'Acceso concedido', minutosRestantes: 0 };
    }

    // El bloqueo anterior ya expiró: el conteo de intentos vuelve a empezar.
    if (cuenta.intentosFallidos >= MAX_INTENTOS_FALLIDOS) {
      cuenta.intentosFallidos = 0;
    }
    cuenta.intentosFallidos += 1;
    cuenta.minutoUltimoFallo = minutoActual;
    return { acceso: false, motivo: 'Contraseña incorrecta', minutosRestantes: 0 };
  }

  obtenerCuenta(usuario) {
    const cuenta = this.cuentas.get(usuario);
    if (!cuenta) {
      throw new Error(`La cuenta ${usuario} no existe`);
    }
    return cuenta;
  }
}

module.exports = { ServicioAcceso };
