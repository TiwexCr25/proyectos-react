import { useMemo } from 'react'
import { BLOCK_INFO, VIEW_COLUMNS, VIEW_ROWS } from '../game/constants.js'
import { blockKey, getBlockAt, getOreDistance } from '../game/world.js'
import Miner from './Miner.jsx'
import './MineBoard.css'

function getTarget(player, selectedCell) {
  if (selectedCell) return selectedCell
  const directions = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  }
  const [x, y] = directions[player.facing]
  return { x: player.x + x, y: player.y + y }
}

export default function MineBoard({
  player,
  cameraX,
  cameraY,
  destroyedBlocks,
  damagedBlocks,
  upgrades,
  selectedCell,
  particles,
  feedback,
  blocksMined,
  onSelectCell,
  onStartMining,
  onStopMining,
}) {
  const target = useMemo(() => getTarget(player, selectedCell), [player, selectedCell])
  const oreRadius = upgrades.detector * 2
  const rows = Array.from({ length: VIEW_ROWS }, (_, screenY) => cameraY + screenY)
  const columns = Array.from({ length: VIEW_COLUMNS }, (_, screenX) => cameraX + screenX)

  function renderTile(x, y, screenX, screenY) {
    const block = getBlockAt(x, y, destroyedBlocks)
    const key = blockKey(x, y)
    const hardness = BLOCK_INFO[block]?.hardness || 0
    const damage = damagedBlocks[key] || 0
    const isSelected = target.x === x && target.y === y
    const inReach = Math.abs(x - player.x) + Math.abs(y - player.y) <= 1
    const isOre = block === 'copper' || block === 'crystal' || block === 'gold'
    const isDetected =
      upgrades.detector > 0 &&
      isOre &&
      getOreDistance(x, y, player) <= oreRadius
    const label = block === 'air' ? 'Espacio abierto' : BLOCK_INFO[block]?.label
    const className = [
      'tile',
      `tile-${block}`,
      isSelected && 'tile-selected',
      isSelected && !inReach && 'tile-out-of-reach',
      isDetected && 'ore-detected',
      damage > 0 && 'tile-damaged',
    ].filter(Boolean).join(' ')

    const contents = (
      <>
        {isOre && <span className={`ore ore-${block}`} />}
        {damage > 0 && (
          <span
            className="damage-meter"
            style={{ '--damage-progress': `${Math.min(100, (damage / hardness) * 100)}%` }}
            aria-hidden="true"
          />
        )}
      </>
    )

    if (block === 'air') {
      return (
        <div
          aria-hidden="true"
          className={className}
          key={key}
          onMouseEnter={() => onSelectCell({ x, y })}
          style={{ gridColumn: screenX + 1, gridRow: screenY + 1 }}
        />
      )
    }

    const hitLabel = damage > 0 ? `, daño ${damage} de ${hardness}` : ''
    return (
      <button
        aria-label={`${label}, dureza ${hardness}${hitLabel}, profundidad ${Math.max(0, y - 2)} m, columna ${x + 1}`}
        aria-pressed={isSelected}
        className={className}
        key={key}
        onFocus={() => onSelectCell({ x, y })}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.repeat) {
            event.preventDefault()
            onStartMining(x, y)
          }
        }}
        onKeyUp={(event) => {
          if (event.key === 'Enter') onStopMining()
        }}
        onMouseDown={(event) => {
          if (event.button !== 0) return
          event.preventDefault()
          onStartMining(x, y)
        }}
        onMouseEnter={() => onSelectCell({ x, y })}
        style={{ gridColumn: screenX + 1, gridRow: screenY + 1 }}
        type="button"
      >
        {contents}
      </button>
    )
  }

  const targetInReach =
    Math.abs(target.x - player.x) + Math.abs(target.y - player.y) <= 1

  return (
    <section className="mine-panel" aria-label="Campo de minería">
      <div className="mine-panel-head">
        <div className="mine-location"><span className="location-mark">⌖</span> CAVERNA DE PIEDRA <span className="location-separator">/</span> NIVEL INFINITO</div>
        <div className="mine-live"><span /> EN VIVO</div>
      </div>
      <div
        className="mine-viewport"
        onMouseLeave={() => {
          onSelectCell(null)
          onStopMining()
        }}
      >
        <div className="mine-world" style={{ '--columns': VIEW_COLUMNS, '--rows': VIEW_ROWS }}>
          {rows.flatMap((worldY, screenY) =>
            columns.map((worldX, screenX) => renderTile(worldX, worldY, screenX, screenY)),
          )}
          {particles.map((particle) => {
            if (
              particle.x < cameraX ||
              particle.x >= cameraX + VIEW_COLUMNS ||
              particle.y < cameraY ||
              particle.y >= cameraY + VIEW_ROWS
            ) return null

            return (
              <span
                aria-hidden="true"
                className={`break-particles break-particles-${particle.type}`}
                key={particle.id}
                style={{
                  gridColumn: particle.x - cameraX + 1,
                  gridRow: particle.y - cameraY + 1,
                }}
              >
                {Array.from({ length: 8 }, (_, index) => (
                  <i
                    key={index}
                    style={{
                      '--particle-angle': `${index * 45}deg`,
                      '--particle-distance': `${10 + (index % 2) * 4}px`,
                    }}
                  />
                ))}
              </span>
            )
          })}
          {player.x >= cameraX && player.x < cameraX + VIEW_COLUMNS && player.y >= cameraY && player.y < cameraY + VIEW_ROWS && (
            <span
              className="player-sprite"
              style={{ gridColumn: player.x - cameraX + 1, gridRow: player.y - cameraY + 1 }}
            >
              <Miner facing={player.facing} />
            </span>
          )}
        </div>
        <div className="world-caption"><span className="caption-dot" /> CAVANDO EN TERRENO DESCONOCIDO</div>
      </div>
      <div className="mine-panel-foot">
        <div className={`mine-feedback${targetInReach ? '' : ' mine-feedback-warning'}`} aria-live="polite">
          <span className="tip-icon">{targetInReach ? '✦' : '!'}</span> {feedback}
        </div>
        <div className="mined-count"><span className="pickaxe-mini">⛏</span> BLOQUES ROTOS <strong>{String(blocksMined).padStart(2, '0')}</strong></div>
      </div>
    </section>
  )
}
