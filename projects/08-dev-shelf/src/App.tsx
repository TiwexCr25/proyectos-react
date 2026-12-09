import './App.css'
import type { Resource } from './types/resource'
import { ResourceCard } from './components/ResourceCard'
import resourcesData from '../public/data/resources.json'
import './lib/testApiClient.ts'
import { groupBy } from './lib/apiClient.ts'

function App() {
  const resources = resourcesData as Resource[]
  const grouped = groupBy(resources, (resource) => resource.level)

  console.log(grouped.basico)
  console.log(grouped.intermedio)
  console.log(grouped.avanzado)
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
