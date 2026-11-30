import { useState, useEffect, useRef } from 'react'
import { Board } from './Board'

export function GameArea ({ onStart, size, difficulty }) {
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
  const [food, setFood] = useState(() => generateFood())
  const [start, setStart] = useState(false)
  const isGrowing = useRef(false)
  const dir = useRef({ x: 1, y: 0 })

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

      return shouldGrow
        ? [...prev, newHead]
        : [...prev.slice(1), newHead]
    })
  }

  useEffect(() => { checkIsOnFood() }, [snake])

  function checkIsOnFood () {
    const headIndex = snake.length - 1
    if (snake[headIndex].x === food.x && snake[headIndex].y === food.y) growSnake()
  }

  function growSnake () {
    setFood(generateFood())
    isGrowing.current = true
  }

  function generateFood () {
    let newFood

    do {
      newFood = {
        x: Math.floor(Math.random() * size),
        y: Math.floor(Math.random() * size)
      }
    } while (snake.some(segment =>
      segment.x === newFood.x &&
      segment.y === newFood.y
    )
    )
    return newFood
  }

  return (
    <div className='game-container-play'>
      <p>prueba</p>
      <button onClick={onStart}>Regresar</button>
      <Board size={size} snake={snake} food={food} />
    </div>
  )
}
