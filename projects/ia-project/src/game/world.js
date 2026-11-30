import { BLOCK_INFO, COLUMNS, START_DEPTH } from './constants.js'

export function blockKey(x, y) {
  return `${x}:${y}`
}

export function terrainAt(x, y) {
  if (y < START_DEPTH) return 'air'
  if (y === START_DEPTH) return 'grass'
  if (y < START_DEPTH + 3) return 'dirt'

  const noise = ((x * 37 + y * 61 + x * y * 13) % 97 + 97) % 97
  const depth = y - START_DEPTH

  if (depth > 10 && noise < 7) return 'gold'
  if (depth > 4 && noise < 16) return 'crystal'
  if (noise < 34) return 'copper'
  return 'stone'
}

export function getBlockAt(x, y, destroyedBlocks) {
  if (x < 0 || x >= COLUMNS || y < 0 || destroyedBlocks[blockKey(x, y)]) {
    return 'air'
  }
  return terrainAt(x, y)
}

export function getBlockHardness(block) {
  return BLOCK_INFO[block]?.hardness ?? 0
}

export function getResourceForBlock(block) {
  return BLOCK_INFO[block]?.resource
}

export function getOreDistance(x, y, player) {
  return Math.abs(x - player.x) + Math.abs(y - player.y)
}
