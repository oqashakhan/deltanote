import { useState } from 'react'
import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CreateNote from './pages/CreateNote.jsx'
import NoteDetail from './pages/NoteDetail.jsx'
import toast from 'react-hot-toast'
function App() {

  return (
    <div className='bg-black'>
    {/* <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background: radial-gradient
( 125%_125%_at_50%_10%, #000_60%, #00FF9D40_100%)]" />    */}
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/create' element={<CreateNote/>}></Route>
      <Route path='/note/:id' element={<NoteDetail/>}></Route>
    </Routes>
    </div>
  )
}

export default App
