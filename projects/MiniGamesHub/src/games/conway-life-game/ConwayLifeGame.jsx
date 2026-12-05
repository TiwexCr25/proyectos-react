import { useState, useEffect } from 'react'
import { createGrid } from './logic/createGrid'
import { getNextGeneration } from './logic/getNextGeneration'
import { Grid } from './components/Grid'
import './styles/conwayLifeGame.css'

function ConwayLifeGame () {
  const [grid, setGrid] = useState(createGrid(30, 30))
  const [generation, setGeneration] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(300)
  const aliveCells = grid.flat().filter(Boolean).length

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

    const intervalId = setInterval(() => { stepSimulation() }, speed)

    return () => clearInterval(intervalId)
  }, [isRunning, speed])

  function stepSimulation () {
    setGrid(prevGrid => getNextGeneration(prevGrid))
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
      <p>Celular vivas: {aliveCells}</p>
      <Grid
        grid={grid}
        onChangeGrid={changeGrid}
      />
      <button onClick={() => stepSimulation()}>Siguiente Generacion</button>
      <button onClick={() => setIsRunning(running => !running)}>
        {isRunning ? 'Pausar' : 'Iniciar'}
      </button>
      <button onClick={() => reset()}>Reiniciar</button>
      <select onChange={(e) => setSpeed(Number(e.target.value))}>
        <option value='700'>Lento (700 ms)</option>
        <option value='300'>Normal (300 ms)</option>
        <option value='100'>Rapido (100 ms)</option>
      </select>
    </>
  )
}

export default ConwayLifeGame
