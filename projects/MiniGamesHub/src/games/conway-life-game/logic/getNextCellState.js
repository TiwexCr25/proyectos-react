import { countAliveNeighboors } from './countAliveNeighbors'

export function getNextCellState (grid, row, column) {
  const neighboors = countAliveNeighboors(grid, row, column)
  const cellState = grid[row][column]
  console.log('celda: ', cellState, ' vecinos: ', neighboors)
  if (cellState === true && neighboors < 2) {
    console.log('soledad - false')
    return false
  }
  if (cellState === true && (neighboors === 2 || neighboors === 3)) {
    console.log('supervivencia - true')
    return true
  }
  if (cellState === true && neighboors > 3) {
    console.log('sobrepoblacion - false')
    return false
  }
  if (cellState === false && neighboors === 3) {
    console.log('nacimiento - true')
    return true
  }
  if (cellState === false && neighboors !== 3) {
    console.log('caso restante - false')
    return false
  }
}
