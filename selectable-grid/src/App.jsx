import { useState } from 'react'
import './App.css'
import SelectableGrid from './Components/SelectableGrid'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h2>Selectable Grid</h2>
      <SelectableGrid rows={10} cols={10} />
    </div>
  )
}

export default App
