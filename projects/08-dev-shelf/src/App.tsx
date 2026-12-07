import './App.css'
import type { Resource } from './types/resource'
import { ResourceCard } from './components/ResourceCard'
import resourcesData from '../public/data/resources.json'

function App() {
  const resources = resourcesData as Resource[]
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
