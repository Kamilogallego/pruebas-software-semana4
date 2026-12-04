const path = require('path');
const { loadFeature, defineFeature } = require('jest-cucumber');
const { ServicioAcceso } = require('../../src/servicioAcceso');

const feature = loadFeature(path.join(__dirname, 'bloqueo-de-cuenta.feature'));

defineFeature(feature, (test) => {
  let servicio;
  let resultado;

  beforeEach(() => {
    servicio = new ServicioAcceso();
    resultado = undefined;
  });

  const existeLaCuenta = (given) => {
    given(/^que existe la cuenta "(.*)" con la contraseña "(.*)"$/, (usuario, contrasena) => {
      servicio.registrarCuenta(usuario, contrasena);
    });
  };

  const tuvoIntentosFallidos = (and) => {
    and(
      /^la cuenta "(.*)" tuvo (\d+) intentos fallidos consecutivos en el minuto (\d+)$/,
      (usuario, intentos, minuto) => {
        for (let i = 0; i < Number(intentos); i += 1) {
          servicio.iniciarSesion(usuario, 'contraseña-incorrecta', Number(minuto));
        }
      }
    );
  };

  const intentaIniciarSesion = (when) => {
    when(
      /^"(.*)" intenta iniciar sesión con la contraseña "(.*)" en el minuto (\d+)$/,
      (usuario, contrasena, minuto) => {
        resultado = servicio.iniciarSesion(usuario, contrasena, Number(minuto));
      }
    );
  };

  test('Una cuenta bloqueada no puede ingresar aunque use la contraseña correcta', ({
    given,
    and,
    when,
    then,
  }) => {
    existeLaCuenta(given);
    tuvoIntentosFallidos(and);
    intentaIniciarSesion(when);

    then(/^el acceso es denegado con el mensaje "(.*)"$/, (mensaje) => {
      expect(resultado.acceso).toBe(false);
      expect(resultado.motivo).toBe(mensaje);
    });

    and(/^faltan (\d+) minutos para que la cuenta se desbloquee$/, (minutos) => {
      expect(resultado.minutosRestantes).toBeCloseTo(Number(minutos), 5);
    });
  });

  test('La cuenta puede ingresar cuando termina el tiempo de bloqueo', ({
    given,
    and,
    when,
    then,
  }) => {
    existeLaCuenta(given);
    tuvoIntentosFallidos(and);
    intentaIniciarSesion(when);

    then('el acceso es concedido', () => {
      expect(resultado.acceso).toBe(true);
    });
  });
});
