import { useCallback, useState } from 'react'
import ControlsPanel from './components/ControlsPanel.jsx'
import InventoryPanel from './components/InventoryPanel.jsx'
import MineBoard from './components/MineBoard.jsx'
import UpgradeMenu from './components/UpgradeMenu.jsx'
import { useMineGame } from './hooks/useMineGame.js'
import './App.css'

function App () {
  const [upgradesOpen, setUpgradesOpen] = useState(false)
  const game = useMineGame({ paused: upgradesOpen })
  const playUiSound = game.playUiSound

  function openUpgrades () {
    game.playUiSound()
    setUpgradesOpen(true)
  }

  const closeUpgrades = useCallback(() => {
    playUiSound()
    setUpgradesOpen(false)
  }, [playUiSound])

  return (
    <main className='game-shell'>
      <header className='topbar'>
        <a className='brand' href='#home' aria-label='Deep Dig, inicio'>
          <span className='brand-icon' aria-hidden='true'>⛏</span>
          <span>DEEP<span className='brand-accent'>DIG</span></span>
        </a>
        <div className='topbar-status'>
          <span className='status-dot' />
          <span>MINA INFINITA</span>
        </div>
        <div className='topbar-actions'>
          <button
            aria-label={game.soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            aria-pressed={game.soundEnabled}
            className={`sound-button${game.soundEnabled ? '' : ' sound-muted'}`}
            onClick={game.toggleSound}
            type='button'
          >
            <span aria-hidden='true'>{game.soundEnabled ? '♫' : '♪'}</span>
            <span className='sound-label'>SFX</span>
          </button>
          <button
            aria-label='Subir al pasto y reiniciar la mina conservando recursos'
            className='surface-button'
            onClick={game.returnToSurface}
            type='button'
          >
            <span aria-hidden='true'>↟</span>
            <span className='surface-label'>Subir al pasto</span>
          </button>
          <button className='upgrades-button' onClick={openUpgrades} type='button'>
            <span aria-hidden='true'>✦</span> Mejoras
          </button>
          <button aria-label='Reiniciar partida' className='reset-button' onClick={game.resetGame} type='button'>
            <span aria-hidden='true'>↻</span>
            <span className='reset-label'>Reiniciar</span>
          </button>
        </div>
      </header>

      <section className='game-content' id='home'>
        <div className='intro'>
          <div className='eyebrow'><span /> EXPLORACIÓN SIN LÍMITES <span className='eyebrow-line' /></div>
          <div className='intro-row'>
            <div>
              <h1>La mina <span>te espera.</span></h1>
              <p>Excava profundo. Descubre lo que duerme bajo tierra.</p>
            </div>
            <div className='depth-card'>
              <span className='depth-icon' aria-hidden='true'>↓</span>
              <div><small>PROFUNDIDAD</small><strong>{game.depth} <i>m</i></strong></div>
            </div>
          </div>
        </div>

        <MineBoard
          blocksMined={game.blocksMined}
          cameraX={game.cameraX}
          cameraY={game.cameraY}
          damagedBlocks={game.damagedBlocks}
          destroyedBlocks={game.destroyedBlocks}
          feedback={game.feedback}
          onStartMining={game.startMining}
          onStopMining={game.stopMining}
          onSelectCell={game.selectCell}
          particles={game.particles}
          player={game.player}
          selectedCell={game.selectedCell}
          upgrades={game.upgrades}
        />

        <section className='lower-grid'>
          <InventoryPanel resources={game.resources} />
          <ControlsPanel />
        </section>

        <footer className='game-footer'>
          <span>DEEP DIG <i>·</i> UNA AVENTURA BAJO TIERRA</span>
          <span>MINA CON CUIDADO <b>♥</b></span>
        </footer>
      </section>

      {upgradesOpen && (
        <UpgradeMenu
          levels={game.upgrades}
          onBuy={game.purchaseUpgrade}
          onClose={closeUpgrades}
          resources={game.resources}
        />
      )}
    </main>
  )
}

export default App
