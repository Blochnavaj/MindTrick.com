 import React from 'react'
import { Routes , Route} from 'react-router-dom'
import UserLayout from './Components/Layout/UserLayout'
import About from './Pages/About'
import Home from './Pages/Home'
import Services from './Pages/Services'
import Contact from './Pages/Contact'
import Psychologist from './Pages/Psychologist'
import ScrollToTop from './Components/Common/ScrollToTop'
 
 function App() {
   return (
     <>
        <ScrollToTop/>
       <Routes>

        <Route path='/' element={<UserLayout/>}>
           <Route index element={<Home/>} />
           <Route path='about-us' element={<About/>} />
           <Route path='services' element={<Services/>} />
           <Route path='contact' element={<Contact/>} />
           <Route path='psychologist' element={<Psychologist/>} />
        </Route>
       </Routes>
     </>
   )
 }
 
 export default App