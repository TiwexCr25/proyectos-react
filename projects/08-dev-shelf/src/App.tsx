import './App.css'
import type { Resource } from './types/resource'
import { ResourceCard } from './components/ResourceCard'
import resourcesData from '../public/data/resources.json'
import { testGuardFuncitons } from './lib/guards'

function App() {
  const resources = resourcesData as Resource[]
  testGuardFuncitons()
  return (
    <>
    <h1>DevShelf</h1>
    {resources.map(r =>
      <ResourceCard key={r.id} resource={r} />
    )}
    </>
  )
}

export default App
