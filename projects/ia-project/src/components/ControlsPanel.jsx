export default function ControlsPanel () {
  return (
    <section className='controls-panel'>
      <div className='section-heading'>
        <div><span className='heading-kicker'>CONTROLES</span><h2>Manos a la obra</h2></div>
        <span className='controls-spark' aria-hidden='true'>✳</span>
      </div>
      <div className='control-row'>
        <div className='key-cluster' aria-label='Moverse con WASD'>
          <kbd>W</kbd><div><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></div>
        </div>
        <span className='control-description'><strong>Moverse</strong><small>La cámara te sigue al acercarte al borde</small></span>
      </div>
      <div className='control-row control-row-mine'>
        <kbd className='mouse-key'>CLICK IZQ.</kbd>
        <span className='control-description'><strong>Minar</strong><small>Mantén pulsado; golpea cada 0,5 s</small></span>
      </div>
      <div className='control-row control-row-mine'>
        <kbd className='space-key'>ESPACIO</kbd>
        <span className='control-description'><strong>Saltar</strong><small>Solo si tienes espacio sobre ti</small></span>
      </div>
    </section>
  )
}
