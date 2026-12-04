# Pruebas de Software · Semana 4 · Actividad TDD y BDD

**Escenario elegido:** C — Bloqueo de cuenta por intentos fallidos.
El sistema bloquea temporalmente una cuenta después de 5 intentos fallidos de inicio de sesión consecutivos, por 15 minutos.

**Stack:** Node.js, Jest (TDD) y jest-cucumber (BDD).

## Estructura

```
docs/pruebas/actividades/semana4/   Casos de prueba (Fase 1) y evidencias de TDD
src/                                Código de la aplicación
tests/unit/                         Pruebas unitarias (Fase 2 · TDD)
tests/bdd/                          Escenario Gherkin en español y sus pasos (Fase 3 · BDD)
```

## Cómo correr las pruebas

```bash
npm install
npm test
```
