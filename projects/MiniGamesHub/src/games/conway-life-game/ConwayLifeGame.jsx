import { useState, useEffect } from 'react'
import { createGrid } from './logic/createGrid'
import { getNextGeneration } from './logic/getNextGeneration'
import { Grid } from './components/Grid'
import './styles/conwayLifeGame.css'

function ConwayLifeGame () {
  const [grid, setGrid] = useState(createGrid(30, 30))
  const [generation, setGeneration] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  function changeGrid (rowObj, columnObj, bool) {
    setGrid(prev => prev.map((row, rowIndex) =>
      row.map((cell, columnIndex) =>
        rowIndex === rowObj && columnIndex === columnObj
          ? bool
          : cell
      )
    ))
  }

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setGrid(prev => getNextGeneration(prev))
      setGeneration(prev => prev + 1)
    }, 500)

    return () => clearInterval(intervalId)
  }, [isRunning])

  function stepSimulation () {
    setGrid(prev => getNextGeneration(prev))
    setGeneration(prev => prev + 1)
  }

  function reset () {
    setGrid(createGrid(30, 30))
    setGeneration(0)
    setIsRunning(false)
  }

  return (
    <>
      <p>Generacion: {generation}</p>
      <Grid
        grid={grid}
        onChangeGrid={changeGrid}
      />
      <button onClick={() => stepSimulation()}>Siguiente Generacion</button>
      <button onClick={() => setIsRunning(running => !running)}>
        {isRunning ? 'Pausar' : 'Iniciar'}
      </button>
      <button onClick={() => reset()}>Reiniciar</button>
    </>
  )
}

export default ConwayLifeGame
