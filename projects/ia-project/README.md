# Deep Dig — Aventura minera

Juego 2D de exploración y minería en una cuadrícula vertical infinita. Excava
bloques con distinta dureza, reúne tierra, roca, cobre, cristal y oro, y mejora
tu pico y detector para llegar más profundo.

## Controles

- **W, A, S, D** o las flechas: moverse; mantener una tecla para seguir avanzando.
- La gravedad hace caer al minero por los túneles excavados.
- **Espacio**: saltar si hay espacio libre arriba.
- **Clic izquierdo sostenido** sobre un bloque vecino: minarlo; golpea cada 0,5 s.
- **Mejoras**: mejora el pico, la velocidad de minería y el detector de minerales.
- **Subir al pasto**: vuelve a la superficie y reinicia el túnel sin perder recursos ni mejoras.
- **SFX**: activa o silencia los sonidos sintetizados del juego.
- **Reiniciar**: comenzar una expedición nueva.

La cámara permanece quieta hasta que te acercas a los bordes del campo. Los
bloques más duros necesitan varios golpes; sus grietas y barra de daño muestran
el progreso. Al pasar el puntero sobre un bloque lejano, la selección roja indica
que todavía está fuera de alcance.

## Desarrollo

Desde esta carpeta, ejecuta `npm run dev` para iniciar el servidor local.
`npm run build` genera la versión de producción y `npm run lint` revisa el código.
