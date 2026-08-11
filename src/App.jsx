import React from 'react'
import Home from './Home'
import About from './About'
import './App.css'
import { Route,Routes,Link,NavLink,useNavigate } from 'react-router-dom'
const App = () => {
  let nav=useNavigate()
  function pooja(){
    nav('/about')
  }
  function neema(){
    nav('/')
  }
  return (
    <div> 
      <button id='pooja' onClick={pooja}>About</button><br></br><br></br>
      <button id='neema' onClick={neema}>Home</button>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
      </Routes>
    </div>
  )
}

export default App