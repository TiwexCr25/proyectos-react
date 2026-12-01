import { useEffect, useRef } from 'react'
import { getUpgradeCost, RESOURCE_INFO, UPGRADES } from '../game/constants.js'
import './UpgradeMenu.css'

function formatCost (cost) {
  return Object.entries(cost)
    .map(([resource, amount]) => `${amount} ${RESOURCE_INFO[resource].label.toLowerCase()}`)
    .join(' · ')
}

export default function UpgradeMenu ({ resources, levels, onBuy, onClose }) {
  const closeButton = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    function handleKeyDown (event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className='upgrade-backdrop' onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby='upgrade-title'
        aria-modal='true'
        className='upgrade-dialog'
        role='dialog'
      >
        <header className='upgrade-header'>
          <div>
            <span className='heading-kicker'>TALLER DEL MINERO</span>
            <h2 id='upgrade-title'>Mejoras</h2>
          </div>
          <button ref={closeButton} aria-label='Cerrar mejoras' className='upgrade-close' onClick={onClose} type='button'>×</button>
        </header>
        <p className='upgrade-intro'>Invierte tus hallazgos para llegar más lejos y excavar más rápido.</p>
        <div className='upgrade-list'>
          {Object.entries(UPGRADES).map(([name, upgrade]) => {
            const level = levels[name]
            const isMaxed = level >= upgrade.maxLevel
            const cost = isMaxed ? null : getUpgradeCost(name, level)
            const canAfford = cost && Object.entries(cost).every(
              ([resource, amount]) => resources[resource] >= amount
            )

            return (
              <article className='upgrade-card' key={name}>
                <div className={`upgrade-icon upgrade-icon-${name}`} aria-hidden='true'>
                  {name === 'pickaxe' ? '⛏' : name === 'detector' ? '⌕' : '↯'}
                </div>
                <div className='upgrade-details'>
                  <div className='upgrade-title-row'>
                    <h3>{upgrade.label}</h3>
                    <span>NIVEL {level}/{upgrade.maxLevel}</span>
                  </div>
                  <p>{upgrade.description}</p>
                  <div className='upgrade-pips' aria-label={`Nivel ${level} de ${upgrade.maxLevel}`}>
                    {Array.from({ length: upgrade.maxLevel }, (_, index) => (
                      <span className={index < level ? 'pip-filled' : ''} key={index} />
                    ))}
                  </div>
                  <button
                    className='buy-upgrade'
                    disabled={isMaxed || !canAfford}
                    onClick={() => onBuy(name)}
                    type='button'
                  >
                    {isMaxed ? 'NIVEL MÁXIMO' : `MEJORAR · ${formatCost(cost)}`}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
        <div className='upgrade-wallet'>
          {Object.entries(resources).map(([resource, amount]) => (
            <span key={resource}>{RESOURCE_INFO[resource].label}: <strong>{amount}</strong></span>
          ))}
        </div>
      </section>
    </div>
  )
}
