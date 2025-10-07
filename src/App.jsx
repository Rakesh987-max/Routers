
import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Componets/Home'
import Contact from './Componets/Contact'
import About from './Componets/About'
import Apple from './Componets/Apple'


const App = () => {
  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Contact/>} > 
      <Route path='home' element={<Home/>} /> 
      <Route path='pages' element={<Apple/>} /> 
      <Route path='about' element={<About/>}/>
     </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App
