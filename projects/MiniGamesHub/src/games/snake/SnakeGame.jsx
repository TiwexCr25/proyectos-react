import { useState } from 'react'
import { Settings } from './components/Settings'
import { GameArea } from './components/GameArea'
import './styles/SnakeGame.css'

function SnakeGame () {
  const [start, setStart] = useState(false)
  const [configSize, setConfigSize] = useState(8)
  const [configDifficulty, setConfigDifficulty] = useState('normal')
  const [configFoods, setConfigFoods] = useState(1)

  return (
    <>
      {
      start
        ? <GameArea onStart={() => setStart(false)} size={configSize} difficulty={configDifficulty} foodsCount={configFoods} />
        : <Settings onStart={() => setStart(true)} onSize={setConfigSize} onDifficulty={setConfigDifficulty} difficulty={configDifficulty} onFoods={setConfigFoods} foods={configFoods} />
      }
    </>
  )
}

export default SnakeGame
