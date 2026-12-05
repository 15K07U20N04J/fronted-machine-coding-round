import { useState } from 'react'
import './App.css'
import Cell from './Components/Cell'

function App() {
  const [order, setOrder] = useState([])
  const [isDeactivating, setIsDeactivating] = useState(false)

  const config = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1]
  ]

  function acivatedCells(index) {
    const newOrder = [...order, index];
    setOrder(newOrder)
    console.log(index, newOrder.length === config.flat(1).filter(Boolean).length);
    if (newOrder.length === config.flat(1).filter(Boolean).length) {
      deactivateCells();
    }
  }

  function deactivateCells() {
    setIsDeactivating(true);
    console.log("DEACTIVATING START");

    const timer = setInterval(() => {
      setOrder((prevOrder) => {
        const newOrder = prevOrder.slice();
        newOrder.pop();
        if (newOrder.length === 0) {
          clearInterval(timer);
          setIsDeactivating(false);
        }
        return newOrder;
      })
    }, 300)
  }

  return (
    <div className='wrapper'>
      <div className='grid' style={{ gridTemplateColumns: `repeat(${config[0].length}, 1fr)` }}>
        {config.flat(1).map((val, index) => {
          return val ? <Cell
            key={index}
            filled={order.includes(index)}
            onClick={() => acivatedCells(index)}
          /> : <span />
        })}

      </div>
    </div>
  )
}

export default App
