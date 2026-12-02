import ticTacToe from '../../games/tic-tac-toe'
import memoryCards from '../../games/memory-cards'
import snakeGame from '../../games/snake'
import conwayLifeGame from '../../games/conway-life-game'

export const gameRegistry = [
  ticTacToe,
  memoryCards,
  snakeGame,
  conwayLifeGame
]

export function getGameById (id) {
  return gameRegistry.find(
    (game) => game.id === id
  ) ?? null
}
