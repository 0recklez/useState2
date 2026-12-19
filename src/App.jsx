import { useState } from 'react'

import CountLog from './CountLog';

import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  function handleBtn() {
    setTimeout(() => {
      setCounter(c => c + 1)
    }, 3000);
  }

  return (
    <>
      <button onClick={handleBtn}>
        click
      </button>
      <h1>{counter}</h1>
      <CountLog></CountLog>

    </>
  )
}

export default App
