import { useState } from 'react'
import { Cell } from './Cell'
import { createGrid } from '../logic/createGrid'
import { countAliveNeighboors } from '../logic/countAliveNeighbors'
import { getNextCellState } from '../logic/getNextCellState'

export function Grid () {
  const [grid, setGrid] = useState(createGrid(5, 5))

  function changeGrid (rowObj, columnObj, bool) {
    setGrid(prev => prev.map((row, rowIndex) =>
      row.map((cell, columnIndex) =>
        rowIndex === rowObj && columnIndex === columnObj
          ? bool
          : cell
      )
    ))
    getNextCellState(grid, rowObj, columnObj)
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
