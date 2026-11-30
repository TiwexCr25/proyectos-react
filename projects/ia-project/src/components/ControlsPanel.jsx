export default function ControlsPanel() {
  return (
    <section className="controls-panel">
      <div className="section-heading">
        <div><span className="heading-kicker">CONTROLES</span><h2>Manos a la obra</h2></div>
        <span className="controls-spark" aria-hidden="true">✳</span>
      </div>
      <div className="control-row">
        <div className="key-cluster" aria-label="Moverse con WASD">
          <kbd>W</kbd><div><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></div>
        </div>
        <span className="control-description"><strong>Moverse</strong><small>La cámara te sigue al acercarte al borde</small></span>
      </div>
      <div className="control-row control-row-mine">
        <kbd className="space-key">ESPACIO</kbd>
        <span className="control-description"><strong>Romper bloque</strong><small>Pulsa varias veces según su dureza</small></span>
      </div>
    </section>
  )
}
