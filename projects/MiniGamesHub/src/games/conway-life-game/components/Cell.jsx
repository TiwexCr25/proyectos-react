export function Cell ({ bool }) {
  return (
    <div className={bool ? 'cell alive' : 'cell dead'} />
  )
}
