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

const START_PLAYER = { x: Math.floor(COLUMNS / 2), y: 2, facing: 'down' }
const START_CAMERA_X = Math.floor((COLUMNS - VIEW_COLUMNS) / 2)
const MOVEMENT_INTERVAL = 120
const GRAVITY_INTERVAL = 240

function createGameState() {
  return {
    player: START_PLAYER,
    cameraX: START_CAMERA_X,
    cameraY: 0,
    destroyedBlocks: {},
    damagedBlocks: {},
    resources: createResources(),
    upgrades: { pickaxe: 0, detector: 0, miningSpeed: 0 },
    blocksMined: 0,
    selectedCell: null,
    falling: false,
    particles: [],
    feedback: 'Explora y rompe bloques para avanzar.',
  }
}

function cameraForPosition(state, x, y) {
  const screenX = x - state.cameraX
  const screenY = y - state.cameraY
  const maxCameraX = COLUMNS - VIEW_COLUMNS
  let cameraX = state.cameraX
  let cameraY = state.cameraY

  if (screenX >= VIEW_COLUMNS - 3) {
    cameraX = Math.min(maxCameraX, x - (VIEW_COLUMNS - 3))
  }
  if (screenX <= 2) cameraX = Math.max(0, x - 2)
  if (screenY >= VIEW_ROWS - 3) cameraY = Math.max(0, y - (VIEW_ROWS - 3))
  if (screenY <= 2) cameraY = Math.max(0, y - 2)

  return { cameraX, cameraY }
}

export function useMineGame({ paused = false } = {}) {
  const [gameState, setGameState] = useState(createGameState)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const gameStateRef = useRef(gameState)
  const heldKeysRef = useRef(new Set())
  const miningIntervalRef = useRef(null)
  const miningTargetRef = useRef(null)
  const mineAtRef = useRef(null)
  const movePlayerRef = useRef(null)
  const applyGravityRef = useRef(null)
  const jumpPlayerRef = useRef(null)
  const particleIdRef = useRef(0)
  const particleTimersRef = useRef(new Set())

  const commit = useCallback((update) => {
    const nextState = update(gameStateRef.current)
    gameStateRef.current = nextState
    setGameState(nextState)
    return nextState
  }, [])

  const sound = useCallback((action, enabled = soundEnabled) => {
    playSound(action, enabled)
  }, [soundEnabled])

  const stopMining = useCallback(() => {
    if (miningIntervalRef.current !== null) {
      window.clearInterval(miningIntervalRef.current)
      miningIntervalRef.current = null
    }
    miningTargetRef.current = null
  }, [])

  const clearParticleTimers = useCallback(() => {
    for (const timer of particleTimersRef.current) {
      window.clearTimeout(timer)
    }
    particleTimersRef.current.clear()
  }, [])

  const movePlayer = useCallback((direction) => {
    const current = gameStateRef.current
    const nextX = current.player.x + direction.x
    const nextY = current.player.y + direction.y
    const outsideWorld = nextX < 0 || nextX >= COLUMNS || nextY < 0
    const nextBlock = getBlockAt(nextX, nextY, current.destroyedBlocks)

    if (outsideWorld || nextBlock !== 'air') {
      if (current.player.facing !== direction.name) {
        commit((state) => ({
          ...state,
          player: { ...state.player, facing: direction.name },
          selectedCell: null,
          feedback: `${BLOCK_INFO[nextBlock]?.label || 'Borde de la mina'}: rompe el bloque que tienes delante.`,
        }))
        sound('bump')
      }
      return
    }

    commit((state) => ({
      ...state,
      player: { x: nextX, y: nextY, facing: direction.name },
      ...cameraForPosition(state, nextX, nextY),
      selectedCell: null,
      feedback: 'Sigue explorando para descubrir nuevas vetas.',
    }))
    sound('move')
  }, [commit, sound])

  const applyGravity = useCallback(() => {
    const current = gameStateRef.current
    const nextY = current.player.y + 1
    const below = getBlockAt(current.player.x, nextY, current.destroyedBlocks)

    if (below !== 'air') {
      if (current.falling) {
        commit((state) => ({
          ...state,
          falling: false,
          feedback: 'Pies firmes. Sigue excavando.',
        }))
        sound('land')
      }
      return
    }

    commit((state) => ({
      ...state,
      player: { ...state.player, y: nextY },
      ...cameraForPosition(state, state.player.x, nextY),
      selectedCell: null,
      falling: true,
      feedback: 'Cayendo por la mina…',
    }))
    if (!current.falling) sound('fall')
  }, [commit, sound])

  const jumpPlayer = useCallback(() => {
    const current = gameStateRef.current
    const nextY = current.player.y - 1
    const above = getBlockAt(current.player.x, nextY, current.destroyedBlocks)

    if (nextY < 0 || above !== 'air') {
      commit((state) => ({
        ...state,
        feedback: 'No hay espacio libre para saltar.',
      }))
      sound('bump')
      return false
    }

    commit((state) => ({
      ...state,
      player: { ...state.player, y: nextY, facing: 'up' },
      ...cameraForPosition(state, state.player.x, nextY),
      selectedCell: null,
      falling: false,
      feedback: '¡Buen salto!',
    }))
    sound('jump')
    return true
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
      return 'out-of-range'
    }

    const block = getBlockAt(x, y, current.destroyedBlocks)
    if (block === 'air') {
      commit((state) => ({
        ...state,
        selectedCell: { x, y },
        feedback: 'No hay ningún bloque que romper ahí.',
      }))
      return 'empty'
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
      const particle = { id: ++particleIdRef.current, x, y, type: block }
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
        particles: [...state.particles, particle],
        selectedCell: { x, y },
        feedback: `${BLOCK_INFO[block].label}: extraído +1 ${RESOURCE_INFO[resource].label.toLowerCase()}.`,
      }))
      const timer = window.setTimeout(() => {
        particleTimersRef.current.delete(timer)
        commit((state) => ({
          ...state,
          particles: state.particles.filter((item) => item.id !== particle.id),
        }))
      }, 700)
      particleTimersRef.current.add(timer)
      sound('break')
      return 'broken'
    }

    commit((state) => ({
      ...state,
      player: { ...state.player, facing },
      damagedBlocks: { ...state.damagedBlocks, [key]: damage },
      selectedCell: { x, y },
      feedback: `${BLOCK_INFO[block].label}: ${damage}/${hardness} de dureza.`,
    }))
    sound('hit')
    return 'hit'
  }, [commit, sound])

  const startMining = useCallback((x, y) => {
    stopMining()
    miningTargetRef.current = { x, y }
    const firstHit = mineAt(x, y)
    if (firstHit !== 'hit') {
      stopMining()
      return
    }

    const speedLevel = gameStateRef.current.upgrades.miningSpeed
    const interval = Math.max(150, 500 - speedLevel * 100)
    miningIntervalRef.current = window.setInterval(() => {
      const target = miningTargetRef.current
      if (!target || !mineAtRef.current) return
      const result = mineAtRef.current(target.x, target.y)
      if (result !== 'hit') stopMining()
    }, interval)
  }, [mineAt, stopMining])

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

  const clearMine = useCallback((feedback) => {
    stopMining()
    clearParticleTimers()
    commit((state) => ({
      ...state,
      player: START_PLAYER,
      cameraX: START_CAMERA_X,
      cameraY: 0,
      destroyedBlocks: {},
      damagedBlocks: {},
      falling: false,
      particles: [],
      selectedCell: null,
      feedback,
    }))
  }, [clearParticleTimers, commit, stopMining])

  const returnToSurface = useCallback(() => {
    clearMine('De vuelta en el pasto. Tus recursos y mejoras siguen contigo.')
    sound('surface')
  }, [clearMine, sound])

  const resetGame = useCallback(() => {
    stopMining()
    clearParticleTimers()
    commit(() => ({
      ...createGameState(),
      feedback: 'Nueva expedición. Buena suerte, minero.',
    }))
    sound('ui')
  }, [clearParticleTimers, commit, sound, stopMining])

  const toggleSound = useCallback(() => {
    const nextEnabled = !soundEnabled
    setSoundEnabled(nextEnabled)
    if (nextEnabled) sound('ui', true)
  }, [sound, soundEnabled])

  const playUiSound = useCallback(() => sound('ui'), [sound])

  useEffect(() => {
    mineAtRef.current = mineAt
    movePlayerRef.current = movePlayer
    applyGravityRef.current = applyGravity
    jumpPlayerRef.current = jumpPlayer
  }, [applyGravity, jumpPlayer, mineAt, movePlayer])

  useEffect(() => {
    const heldKeys = heldKeysRef.current
    if (paused) {
      heldKeys.clear()
      stopMining()
      return undefined
    }

    let gravityTicks = 0
    function handleKeyDown(event) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      const direction = DIRECTIONS[key]
      if (direction) {
        event.preventDefault()
        if (!heldKeys.has(key)) {
          heldKeys.add(key)
          movePlayerRef.current(direction)
        }
      } else if (event.code === 'Space') {
        event.preventDefault()
        if (!event.repeat) jumpPlayerRef.current()
      }
    }

    function handleKeyUp(event) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      heldKeys.delete(key)
      if (key === 'Enter') stopMining()
    }

    function handleBlur() {
      heldKeys.clear()
      stopMining()
    }

    const physicsTimer = window.setInterval(() => {
      const heldKeysList = Array.from(heldKeys)
      const key = heldKeysList[heldKeysList.length - 1]
      if (key && DIRECTIONS[key]) movePlayerRef.current(DIRECTIONS[key])

      gravityTicks += MOVEMENT_INTERVAL
      if (gravityTicks >= GRAVITY_INTERVAL) {
        gravityTicks = 0
        applyGravityRef.current()
      }
    }, MOVEMENT_INTERVAL)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('mouseup', stopMining)
    window.addEventListener('blur', handleBlur)
    return () => {
      window.clearInterval(physicsTimer)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('mouseup', stopMining)
      window.removeEventListener('blur', handleBlur)
      heldKeys.clear()
      stopMining()
    }
  }, [paused, stopMining])

  useEffect(() => {
    const particleTimers = particleTimersRef.current
    return () => {
      for (const timer of particleTimers) {
        window.clearTimeout(timer)
      }
      particleTimers.clear()
      stopMining()
    }
  }, [stopMining])

  return {
    ...gameState,
    depth: Math.max(0, gameState.player.y - 2),
    soundEnabled,
    selectCell,
    mineAt,
    startMining,
    stopMining,
    movePlayer,
    jumpPlayer,
    applyGravity,
    purchaseUpgrade,
    returnToSurface,
    resetGame,
    toggleSound,
    playUiSound,
  }
}
