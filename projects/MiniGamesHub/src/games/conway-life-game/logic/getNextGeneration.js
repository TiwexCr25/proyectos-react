import { getNextCellState } from './getNextCellState'

export function getNextGeneration (grid) {
  return grid.map((row, rowIndex) =>
    row.map((column, columnIndex) =>
      getNextCellState(grid, rowIndex, columnIndex)
    )
  )
}
