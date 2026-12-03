import { useState } from 'react'
import { Cell } from './Cell'
import { createGrid } from '../logic/createGrid'
import { getNextGeneration } from '../logic/getNextGeneration'

export function Grid () {
  const [grid, setGrid] = useState(createGrid(30, 30))

  function changeGrid (rowObj, columnObj, bool) {
    setGrid(prev => prev.map((row, rowIndex) =>
      row.map((cell, columnIndex) =>
        rowIndex === rowObj && columnIndex === columnObj
          ? bool
          : cell
      )
    ))
  }

  function nextGeneration () {
    setGrid(prev => getNextGeneration(prev))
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
      <button onClick={() => nextGeneration()}>Siguiente Generacion</button>
    </>
  )
}
