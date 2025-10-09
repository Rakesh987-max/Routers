
import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Contact from './Components/Contact' 
import About from './Components/About' 
import Service from './Components/Service' 
import Home from './Components/Home'

const App = () => {
  return (
    
    <BrowserRouter>
    
     <Routes>
      <Route path="/" element={<Home/>}>
        <Route path="about" element={<About/>}/>
        <Route path="contact" element={<Contact/>}/>
        <Route path="service" element={<Service/>}/>
      </Route>
     </Routes>
    </BrowserRouter>

  )
}

export default App
