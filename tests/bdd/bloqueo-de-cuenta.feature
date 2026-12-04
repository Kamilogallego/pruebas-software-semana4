# language: es
Característica: Bloqueo de cuenta por intentos fallidos
  Como responsable de la seguridad del sistema
  Quiero que una cuenta se bloquee 15 minutos después de 5 intentos fallidos consecutivos
  Para evitar que alguien adivine contraseñas por fuerza bruta

  Escenario: Una cuenta bloqueada no puede ingresar aunque use la contraseña correcta
    Dado que existe la cuenta "kamilo" con la contraseña "Segura123"
    Y la cuenta "kamilo" tuvo 5 intentos fallidos consecutivos en el minuto 0
    Cuando "kamilo" intenta iniciar sesión con la contraseña "Segura123" en el minuto 3
    Entonces el acceso es denegado con el mensaje "Cuenta bloqueada"
    Y faltan 12 minutos para que la cuenta se desbloquee

  Escenario: La cuenta puede ingresar cuando termina el tiempo de bloqueo
    Dado que existe la cuenta "kamilo" con la contraseña "Segura123"
    Y la cuenta "kamilo" tuvo 5 intentos fallidos consecutivos en el minuto 0
    Cuando "kamilo" intenta iniciar sesión con la contraseña "Segura123" en el minuto 15
    Entonces el acceso es concedido
