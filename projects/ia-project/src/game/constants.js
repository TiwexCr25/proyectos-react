export const COLUMNS = 31
export const VIEW_COLUMNS = 19
export const VIEW_ROWS = 12
export const START_DEPTH = 3

export const DIRECTIONS = {
  w: { x: 0, y: -1, name: 'up' },
  ArrowUp: { x: 0, y: -1, name: 'up' },
  s: { x: 0, y: 1, name: 'down' },
  ArrowDown: { x: 0, y: 1, name: 'down' },
  a: { x: -1, y: 0, name: 'left' },
  ArrowLeft: { x: -1, y: 0, name: 'left' },
  d: { x: 1, y: 0, name: 'right' },
  ArrowRight: { x: 1, y: 0, name: 'right' },
}

export const RESOURCE_INFO = {
  dirt: { label: 'Tierra', icon: '▰', color: 'soil' },
  stone: { label: 'Roca', icon: '◆', color: 'stone' },
  copper: { label: 'Cobre', icon: '✦', color: 'copper' },
  crystal: { label: 'Cristal', icon: '✧', color: 'crystal' },
  gold: { label: 'Oro', icon: '✦', color: 'gold' },
}

export const BLOCK_INFO = {
  grass: { hardness: 1, resource: 'dirt', label: 'Hierba' },
  dirt: { hardness: 1, resource: 'dirt', label: 'Tierra' },
  stone: { hardness: 3, resource: 'stone', label: 'Roca' },
  copper: { hardness: 4, resource: 'copper', label: 'Cobre' },
  gold: { hardness: 5, resource: 'gold', label: 'Oro' },
  crystal: { hardness: 6, resource: 'crystal', label: 'Cristal' },
}

export const UPGRADES = {
  pickaxe: {
    label: 'Pico reforzado',
    description: 'Aumenta el daño por golpe y rompe bloques resistentes más rápido.',
    maxLevel: 3,
    cost: (nextLevel) => ({
      stone: 4 + (nextLevel - 1) * 4,
      copper: 2 + (nextLevel - 1) * 2,
    }),
  },
  detector: {
    label: 'Detector de vetas',
    description: 'Revela minerales en un radio cada vez mayor.',
    maxLevel: 3,
    cost: (nextLevel) => ({
      copper: 4 + (nextLevel - 1) * 3,
      crystal: 2 + (nextLevel - 1) * 2,
    }),
  },
  miningSpeed: {
    label: 'Minería veloz',
    description: 'Reduce el tiempo entre golpes mientras mantienes pulsado el ratón.',
    maxLevel: 3,
    cost: (nextLevel) => ({
      stone: 4 + (nextLevel - 1) * 3,
      copper: 2 + (nextLevel - 1),
    }),
  },
}

export function getUpgradeCost(name, level) {
  return UPGRADES[name].cost(level + 1)
}

export function createResources() {
  return Object.fromEntries(Object.keys(RESOURCE_INFO).map((resource) => [resource, 0]))
}
