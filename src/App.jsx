import { useState } from 'react'
import pyramidImg from './assets/All_Gizah_Pyramids.jpg'
import './App.css'

import About from './components/About'
import Battlefield from './components/Battlefield'
import Content from './components/Content'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Content>
        <Battlefield />
        <About />
      </Content>
      <Footer />
    </>
  )
}

export default App
