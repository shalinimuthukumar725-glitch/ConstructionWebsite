import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import GetQuote from './Components/GetQuote'
import HomeSection from './Components/HomeSection'
import About from './Components/About'
import Services from './Components/Services'
import Process from './Components/Process'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomeSection/>}/>
      <Route path="/getquote" element={<GetQuote/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/process"  element={<Process/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter> 
  {/* {/* <Home/>  */}
    </>
  )
}

export default App
