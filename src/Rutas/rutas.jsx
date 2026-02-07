import React from 'react'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { Home } from '../paginas/Home/Home'
import { Catalogo } from '../paginas/Catalogo/Catalogo'



export const AppRouter = () => {
  return (
    <HashRouter>

      <Routes>

        <Route path="/*" element={<Home />} />
        <Route path="/cat" element={<Catalogo />} />



      </Routes>
   
    </HashRouter>

  )
}