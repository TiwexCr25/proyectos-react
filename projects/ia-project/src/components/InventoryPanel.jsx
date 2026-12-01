import { RESOURCE_INFO } from '../game/constants.js'

export default function InventoryPanel ({ resources }) {
  const total = Object.values(resources).reduce((sum, amount) => sum + amount, 0)

  return (
    <section className='inventory-panel' aria-label='Inventario de recursos'>
      <div className='section-heading'>
        <div><span className='heading-kicker'>TU MOCHILA</span><h2>Recursos</h2></div>
        <span className='inventory-total'>{total} <small>unid.</small></span>
      </div>
      <div className='resource-list'>
        {Object.entries(RESOURCE_INFO).map(([key, info]) => (
          <div className='resource-item' key={key}>
            <span className={`resource-icon resource-${info.color}`} aria-hidden='true'>{info.icon}</span>
            <span className='resource-name'>{info.label}</span>
            <strong className='resource-amount'>{String(resources[key]).padStart(2, '0')}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
