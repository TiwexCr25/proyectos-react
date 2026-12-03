export function countAliveNeighboors (grid, row, column) {
  const rows = grid.length
  const columns = grid[0].length
  let count = 0

  const DIRECTIONS = [
    [-1, -1], [0, -1], [1, -1],
    [-1, 0], [1, 0],
    [-1, 1], [0, 1], [1, 1]
  ]

  for (const [dr, dc] of DIRECTIONS) {
    const nw = row + dr
    const nc = column + dc

    if (nw >= 0 && nw < rows && nc >= 0 && nc < columns) {
      if (grid[nw][nc] === true) count++
    }
  }
  return count
}
