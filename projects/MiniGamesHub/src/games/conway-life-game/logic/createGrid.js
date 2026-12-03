export function createGrid (rows, columns) {
  const newGrid = Array.from(
    { length: rows },
    () => Array(columns).fill(false)
  )
  return newGrid
}
