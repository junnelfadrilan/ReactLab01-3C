import { useState } from 'react'
import './App.css'
import RatingApp from './components/RatingApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RatingApp />
    </>
  )
}

export default App
