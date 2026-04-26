import Timer from './components/Timer'
import './App.css'
import Modal from "./components/Modal"
import { useState } from 'react'

function App() {
  const [timerExist, setTimerExist] = useState(true);

  return (
    <div>
      {timerExist && <Timer setTimerExist={setTimerExist} />}
      <Modal />
    </div>
  )
}

export default App
