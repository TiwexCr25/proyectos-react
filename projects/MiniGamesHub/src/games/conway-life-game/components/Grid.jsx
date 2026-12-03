import { Cell } from './Cell'

export function Grid () {
  const grid = Array.from(
    { length: 30 },
    () => Array(30).fill(false)
  )
  return (
    <>
      <p>Grid</p>
      <Cell bool />
    </>
  )
}
