import { useState } from 'react'
import { Cell } from './Cell'

export function Grid () {
  const [grid, setGrid] = useState(Array.from(
    { length: 30 },
    () => Array(30).fill(false)
  ))

  function changeGrid (rowObj, columnObj, bool) {
    setGrid(prev => prev.map((row, rowIndex) =>
      row.map((cell, columnIndex) =>
        rowIndex === rowObj && columnIndex === columnObj
          ? bool
          : cell
      )
    ))
  }

  return (
    <>
      {
        grid.map((row, rowIndex) =>
          <div key={rowIndex} className='row'>
            {row.map((column, columnIndex) =>
              <Cell
                key={columnIndex}
                row={rowIndex}
                column={columnIndex}
                bool={grid[rowIndex][columnIndex]}
                onChangeGrid={changeGrid}
              />)}
          </div>
        )
      }
    </>
  )
}
