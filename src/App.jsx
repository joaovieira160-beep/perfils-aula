import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './assets/components/Header/Header'
import Main from './assets/components/Main/Main'


function App() {
  const [curtidas, setCurtidas] = useState(0)

  return (
    <div className="app">
      <Header/>
      <Main/>
    </div>
  )
}

export default App
