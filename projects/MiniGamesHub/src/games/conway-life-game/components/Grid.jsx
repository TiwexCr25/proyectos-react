import { Cell } from './Cell'

export function Grid ({ grid, onChangeGrid }) {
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
                onChangeGrid={onChangeGrid}
              />)}
          </div>
        )
      }
    </>
  )
}
