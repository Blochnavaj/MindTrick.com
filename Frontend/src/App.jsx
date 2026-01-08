 import React from 'react'
import { Routes , Route} from 'react-router-dom'
import UserLayout from './Components/Layout/UserLayout'
import About from './Pages/About'
import Home from './Pages/Home'
 
 function App() {
   return (
     <>
       <Routes>

        <Route path='/' element={<UserLayout/>}>
           <Route index element={<Home/>} />
           <Route path='about-us' element={<About/>} />
        </Route>
       </Routes>
     </>
   )
 }
 
 export default App