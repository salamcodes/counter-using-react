import { useState } from 'react'

import './App.css'


function App() {
  const [count, setCount] = useState(0)
  function addCount() {
    setCount(count + 1)
  }
  function lessCount() {
    count > 0 ? setCount(count - 1) : null
  }

  return (
    <>
      <div className="counter-box">
        <h1>Counter App</h1>
        <div className="count">{count}</div>
        <div>
          <button onClick={lessCount}>-</button>
          <button onClick={addCount}>+</button>
        </div>

      </div>
    </>
  )
}

export default App
