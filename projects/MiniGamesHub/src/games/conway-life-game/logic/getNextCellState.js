import { countAliveNeighboors } from './countAliveNeighbors'

export function getNextCellState (grid, row, column) {
  const neighboors = countAliveNeighboors(grid, row, column)
  const cellState = grid[row][column]
  if (cellState === true && neighboors < 2) {
    return false
  }
  if (cellState === true && (neighboors === 2 || neighboors === 3)) {
    return true
  }
  if (cellState === true && neighboors > 3) {
    return false
  }
  if (cellState === false && neighboors === 3) {
    return true
  }
  if (cellState === false && neighboors !== 3) {
    return false
  }
}
