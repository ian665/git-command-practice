import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './Pages/Home/index.css'
import Home from './Pages/Home/index.jsx'
import Page1 from './Pages/Page1/index.jsx'
import Page2 from './Pages/Page2/index.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/Page1" element={<Page1 />}/>
      <Route path="/Page2" element={<Page2 />}/>
    </Routes>
  </BrowserRouter>
)
