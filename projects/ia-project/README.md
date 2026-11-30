# Deep Dig — Aventura minera

Juego 2D de exploración y minería en una cuadrícula vertical infinita. Excava
bloques con distinta dureza, reúne tierra, roca, cobre, cristal y oro, y mejora
tu pico y detector para llegar más profundo.

## Controles

- **W, A, S, D** o las flechas: moverse.
- **Espacio**: romper el bloque hacia el que mira el minero.
- **Clic**: romper un bloque vecino.
- **Mejoras**: compra un pico más potente y un detector de minerales.
- **SFX**: activa o silencia los sonidos sintetizados del juego.
- **Reiniciar**: comenzar una expedición nueva.

La cámara permanece quieta hasta que te acercas a los bordes del campo. Los
bloques más duros necesitan varios golpes; sus grietas y barra de daño muestran
el progreso. Al pasar el puntero sobre un bloque lejano, la selección roja indica
que todavía está fuera de alcance.

## Desarrollo

Desde esta carpeta, ejecuta `npm run dev` para iniciar el servidor local.
`npm run build` genera la versión de producción y `npm run lint` revisa el código.
