export default function Miner ({ facing }) {
  return (
    <span className={`miner miner-${facing}`} aria-hidden='true'>
      <span className='miner-pack' />
      <span className='miner-body' />
      <span className='miner-head'><span className='miner-lamp' /></span>
      <span className='miner-pick' />
    </span>
  )
}
