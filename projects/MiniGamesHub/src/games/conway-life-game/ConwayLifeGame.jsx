import { useState } from 'react'
import { createGrid } from './logic/createGrid'
import { getNextGeneration } from './logic/getNextGeneration'
import { Grid } from './components/Grid'
import './styles/conwayLifeGame.css'

function ConwayLifeGame () {
  const [grid, setGrid] = useState(createGrid(30, 30))
  const [generation, setGeneration] = useState(0)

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
    setGeneration(prev => prev + 1)
  }
  return (
    <>
      <p>Generacion: {generation}</p>
      <Grid
        grid={grid}
        onChangeGrid={changeGrid}
      />
      <button onClick={() => nextGeneration()}>Siguiente Generacion</button>
    </>
  )
}

export default ConwayLifeGame
