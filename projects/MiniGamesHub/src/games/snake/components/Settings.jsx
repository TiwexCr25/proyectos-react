export function Settings ({
  onStart,
  onSize,
  onDifficulty,
  difficulty,
  onFoods,
  foods
}) {
  return (
    <div className='game-container-settings'>
      <h1>Snake Game</h1>
      <div className='form-row'>
        <label htmlFor='map-size'>Tamaño del mapa:</label>
        <select id='map-size' onChange={(e) => onSize(e.target.value)}>
          <option value='8'>8x8</option>
          <option value='16'>16x16</option>
          <option value='32'>32x32</option>
          <option value='64'>64x64</option>
        </select>
      </div>
      <div className='form-row'>
        <label htmlFor='map-size'>Dificultad: </label>
        <select id='difficulty' value={difficulty} onChange={(e) => onDifficulty(e.target.value)}>
          <option value='veryEasy'>Muy Facil</option>
          <option value='easy'>Facil</option>
          <option value='normal'>Normal</option>
          <option value='hard'>Dificil</option>
          <option value='veryHard'>Muy Dificil</option>
        </select>
      </div>
      <p>Cantidad de comida:
        <span>
          <input
            type='number'
            value={foods}
            min='1'
            max='32'
            step='1'
            onChange={(e) => {
              const value = Number(e.target.value)
              const boundedValue = Number.isFinite(value)
                ? Math.min(32, Math.max(1, Math.floor(value)))
                : 1
              onFoods(boundedValue)
            }}
          />
        </span>
      </p>
      <button onClick={onStart}>Jugar</button>
    </div>
  )
}
