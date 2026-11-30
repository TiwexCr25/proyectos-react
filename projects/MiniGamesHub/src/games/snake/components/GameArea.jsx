import { useState, useEffect, useRef } from 'react'
import { Board } from './Board'
import Modal from '../../../shared/components/Modal.jsx'

export function GameArea ({ onStart, size, difficulty, foodsCount }) {
  const tickInterval = useRef(null)
  const tickDifficulty = () => {
    switch (difficulty) {
      case 'veryEasy':
        return 500
      case 'easy':
        return 250
      case 'normal':
        return 150
      case 'hard':
        return 100
      case 'veryHard':
        return 50
      default:
        return 150
    }
  }
  const [snake, setSnake] = useState([
    { x: 2, y: 2 },
    { x: 3, y: 2 },
    { x: 4, y: 2 },
    { x: 5, y: 2 }
  ])

  function generateFood (existingFoods = [], snakeSegments = snake) {
    const boardSize = Number(size)
    if (!Number.isInteger(boardSize) || boardSize <= 0) return null

    const occupiedPositions = new Set(
      [...snakeSegments, ...existingFoods].map(({ x, y }) => `${x},${y}`)
    )
    if (occupiedPositions.size >= boardSize * boardSize) return null

    let newFood

    do {
      newFood = {
        x: Math.floor(Math.random() * boardSize),
        y: Math.floor(Math.random() * boardSize)
      }
    } while (occupiedPositions.has(`${newFood.x},${newFood.y}`))

    return newFood
  }

  function generaAllFoods (snakeSegments = snake) {
    const requestedCount = Number(foodsCount)
    const count = Number.isFinite(requestedCount)
      ? Math.max(0, Math.floor(requestedCount))
      : 0
    const boardSize = Number(size)
    const availableCount = Math.max(0, boardSize * boardSize - snakeSegments.length)
    const initialFoods = []

    while (initialFoods.length < Math.min(count, availableCount)) {
      const newFood = generateFood(initialFoods, snakeSegments)
      if (!newFood) break
      initialFoods.push(newFood)
    }

    return initialFoods
  }

  const [score, setScore] = useState(0)
  const [foods, setFoods] = useState(() => generaAllFoods())
  const [start, setStart] = useState(false)
  const isGrowing = useRef(false)
  const dir = useRef({ x: 1, y: 0 })
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      setStart(true)
      switch (e.key) {
        case 'a':
          dir.current = { x: -1, y: 0 }
          break
        case 'd':
          dir.current = { x: 1, y: 0 }
          break
        case 'w':
          dir.current = { x: 0, y: -1 }
          break
        case 's':
          dir.current = { x: 0, y: 1 }
          break
      }
    }

    window.addEventListener('keydown', onKey)

    if (start) tickInterval.current = setInterval(tick, tickDifficulty())

    return () => {
      window.removeEventListener('keydown', onKey)
      clearInterval(tickInterval.current)
    }
  }, [start, difficulty])

  const tick = () => {
    const shouldGrow = isGrowing.current
    isGrowing.current = false

    setSnake(prev => {
      const head = prev[prev.length - 1]

      const newHead = {
        x: head.x + dir.current.x,
        y: head.y + dir.current.y
      }
      if (newHead.x >= size) newHead.x = 0
      if (newHead.y >= size) newHead.y = 0
      if (newHead.x < 0) newHead.x = size - 1
      if (newHead.y < 0) newHead.y = size - 1

      return shouldGrow
        ? [...prev, newHead]
        : [...prev.slice(1), newHead]
    })
  }

  useEffect(() => { checkIsInAnyFood(); checkIsOnBody() }, [snake, foods])

  function checkIsInAnyFood () {
    const head = snake[snake.length - 1]
    const eatenFoodIndex = foods.findIndex(
      food => food.x === head.x && food.y === head.y
    )
    if (eatenFoodIndex !== -1) growSnake(eatenFoodIndex)
  }

  function checkIsOnBody () {
    const head = snake[snake.length - 1]
    if (snake.slice(0, -1).some(part => part.x === head.x && part.y === head.y)) {
      setShowModal(true)
      clearInterval(tickInterval.current)
    }
  }

  function growSnake (eatenFoodIndex) {
    const remainingFoods = foods.filter((_, index) => index !== eatenFoodIndex)
    const newFood = generateFood(remainingFoods)

    setFoods(newFood ? [...remainingFoods, newFood] : remainingFoods)
    setScore(currentScore => currentScore + 1)
    isGrowing.current = true
  }

  function resetGame () {
    const initialSnake = [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 4, y: 2 },
      { x: 5, y: 2 }
    ]
    setSnake(initialSnake)
    setFoods(generaAllFoods(initialSnake))
    setStart(false)
    setScore(0)
    setShowModal(false)
    dir.current = { x: 1, y: 0 }
    isGrowing.current = false
  }

  return (
    <>
      <div className='game-container-play'>
        <button onClick={onStart}>Regresar</button>
        <p>Record: {score}</p>
        <Board size={size} snake={snake} foods={foods} />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>Chocaste!</h2>
        <p>Puntaje: {score}</p>
        <button onClick={() => resetGame()}>Reiniciar</button>
      </Modal>
    </>
  )
}
