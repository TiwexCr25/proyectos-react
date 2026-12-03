export function Cell ({ row, column, bool, onChangeGrid }) {
  return (
    <div className={bool ? 'cell alive' : 'cell dead'} onClick={() => onChangeGrid(row, column, !bool)} />
  )
}
