import { useCallback, useEffect, useRef, useState } from 'react'
import {
  BLOCK_INFO,
  COLUMNS,
  DIRECTIONS,
  RESOURCE_INFO,
  UPGRADES,
  VIEW_COLUMNS,
  VIEW_ROWS,
  createResources,
  getUpgradeCost,
} from '../game/constants.js'
import { playSound } from '../game/audio.js'
import {
  blockKey,
  getBlockAt,
  getBlockHardness,
  getResourceForBlock,
} from '../game/world.js'

const START_PLAYER = { x: Math.floor(COLUMNS / 2), y: 1, facing: 'down' }
const START_CAMERA_X = Math.floor((COLUMNS - VIEW_COLUMNS) / 2)

function createGameState() {
  return {
    player: START_PLAYER,
    cameraX: START_CAMERA_X,
    cameraY: 0,
    destroyedBlocks: {},
    damagedBlocks: {},
    resources: createResources(),
    upgrades: { pickaxe: 0, detector: 0 },
    blocksMined: 0,
    selectedCell: null,
    feedback: 'Explora y rompe bloques para avanzar.',
  }
}

export function useMineGame({ paused = false } = {}) {
  const [gameState, setGameState] = useState(createGameState)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const gameStateRef = useRef(gameState)

  const commit = useCallback((update) => {
    const nextState = update(gameStateRef.current)
    gameStateRef.current = nextState
    setGameState(nextState)
    return nextState
  }, [])

  const sound = useCallback((action, enabled = soundEnabled) => {
    playSound(action, enabled)
  }, [soundEnabled])

  const movePlayer = useCallback((direction) => {
    const current = gameStateRef.current
    const nextX = current.player.x + direction.x
    const nextY = current.player.y + direction.y
    const nextBlock = getBlockAt(nextX, nextY, current.destroyedBlocks)

    if (nextBlock !== 'air') {
      commit((state) => ({
        ...state,
        player: { ...state.player, facing: direction.name },
        selectedCell: null,
        feedback: `${BLOCK_INFO[nextBlock]?.label || 'Bloque'}: rompe el bloque que tienes delante.`,
      }))
      sound('bump')
      return
    }

    commit((state) => {
      const screenX = nextX - state.cameraX
      const screenY = nextY - state.cameraY
      const maxCameraX = COLUMNS - VIEW_COLUMNS
      let cameraX = state.cameraX
      let cameraY = state.cameraY
      if (screenX >= VIEW_COLUMNS - 3) {
        cameraX = Math.min(maxCameraX, nextX - (VIEW_COLUMNS - 3))
      }
      if (screenX <= 2) cameraX = Math.max(0, nextX - 2)
      if (screenY >= VIEW_ROWS - 3) cameraY = Math.max(0, nextY - (VIEW_ROWS - 3))
      if (screenY <= 2) cameraY = Math.max(0, nextY - 2)

      return {
        ...state,
        player: { x: nextX, y: nextY, facing: direction.name },
        cameraX,
        cameraY,
        selectedCell: null,
        feedback: 'Sigue excavando para descubrir nuevas vetas.',
      }
    })
    sound('move')
  }, [commit, sound])

  const mineAt = useCallback((x, y) => {
    const current = gameStateRef.current
    const distance = Math.abs(x - current.player.x) + Math.abs(y - current.player.y)

    if (distance > 1) {
      commit((state) => ({
        ...state,
        selectedCell: { x, y },
        feedback: 'FUERA DE ALCANCE · Acércate al bloque para minarlo.',
      }))
      sound('denied')
      return
    }

    const block = getBlockAt(x, y, current.destroyedBlocks)
    if (block === 'air') {
      commit((state) => ({
        ...state,
        selectedCell: { x, y },
        feedback: 'No hay ningún bloque que romper ahí.',
      }))
      sound('denied')
      return
    }

    const facing = x > current.player.x
      ? 'right'
      : x < current.player.x
        ? 'left'
        : y > current.player.y
          ? 'down'
          : 'up'
    const key = blockKey(x, y)
    const hardness = getBlockHardness(block)
    const damage = (current.damagedBlocks[key] || 0) + 1 + current.upgrades.pickaxe
    const resource = getResourceForBlock(block)

    if (damage >= hardness) {
      commit((state) => ({
        ...state,
        player: { ...state.player, facing },
        destroyedBlocks: { ...state.destroyedBlocks, [key]: true },
        damagedBlocks: Object.fromEntries(
          Object.entries(state.damagedBlocks).filter(([damagedKey]) => damagedKey !== key),
        ),
        resources: {
          ...state.resources,
          [resource]: state.resources[resource] + 1,
        },
        blocksMined: state.blocksMined + 1,
        selectedCell: { x, y },
        feedback: `${BLOCK_INFO[block].label}: extraído +1 ${RESOURCE_INFO[resource].label.toLowerCase()}.`,
      }))
      sound('break')
      return
    }

    commit((state) => ({
      ...state,
      player: { ...state.player, facing },
      damagedBlocks: { ...state.damagedBlocks, [key]: damage },
      selectedCell: { x, y },
      feedback: `${BLOCK_INFO[block].label}: ${damage}/${hardness} de dureza.`,
    }))
    sound('hit')
  }, [commit, sound])

  const mineFacing = useCallback(() => {
    const { player } = gameStateRef.current
    const direction = Object.values(DIRECTIONS).find(
      (item) => item.name === player.facing,
    )
    mineAt(player.x + direction.x, player.y + direction.y)
  }, [mineAt])

  const selectCell = useCallback((cell) => {
    commit((state) => {
      if (
        state.selectedCell?.x === cell?.x &&
        state.selectedCell?.y === cell?.y
      ) {
        return state
      }
      return { ...state, selectedCell: cell }
    })
  }, [commit])

  const purchaseUpgrade = useCallback((name) => {
    const current = gameStateRef.current
    const upgrade = UPGRADES[name]
    const currentLevel = current.upgrades[name]

    if (currentLevel >= upgrade.maxLevel) {
      commit((state) => ({ ...state, feedback: `${upgrade.label}: ya alcanzaste el nivel máximo.` }))
      sound('denied')
      return false
    }

    const cost = getUpgradeCost(name, currentLevel)
    const canAfford = Object.entries(cost).every(
      ([resource, amount]) => current.resources[resource] >= amount,
    )

    if (!canAfford) {
      commit((state) => ({ ...state, feedback: 'Te faltan recursos para esa mejora.' }))
      sound('denied')
      return false
    }

    commit((state) => {
      const remainingResources = { ...state.resources }
      for (const [resource, amount] of Object.entries(cost)) {
        remainingResources[resource] -= amount
      }

      return {
        ...state,
        resources: remainingResources,
        upgrades: { ...state.upgrades, [name]: state.upgrades[name] + 1 },
        feedback: `${upgrade.label} mejorado al nivel ${currentLevel + 1}.`,
      }
    })
    sound('upgrade')
    return true
  }, [commit, sound])

  const resetGame = useCallback(() => {
    commit(() => ({
      ...createGameState(),
      feedback: 'Nueva expedición. Buena suerte, minero.',
    }))
    sound('ui')
  }, [commit, sound])

  const toggleSound = useCallback(() => {
    const nextEnabled = !soundEnabled
    setSoundEnabled(nextEnabled)
    if (nextEnabled) sound('ui', true)
  }, [sound, soundEnabled])

  const playUiSound = useCallback(() => sound('ui'), [sound])

  useEffect(() => {
    if (paused) return undefined

    function handleKeyDown(event) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      const direction = DIRECTIONS[key]
      if (direction) {
        event.preventDefault()
        movePlayer(direction)
      } else if (event.code === 'Space') {
        if (event.repeat) return
        event.preventDefault()
        mineFacing()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mineFacing, movePlayer, paused])

  return {
    ...gameState,
    depth: Math.max(0, gameState.player.y - 2),
    soundEnabled,
    selectCell,
    mineAt,
    mineFacing,
    movePlayer,
    purchaseUpgrade,
    resetGame,
    toggleSound,
    playUiSound,
  }
}
