import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layout'
import Home from './pages/home'
import Todo from './pages/todo'
import Counter from './pages/counter'
import InfoSyncContext from './pages/infoSyncContext'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>} />
            <Route path='/home' element={<Home/>} />
            <Route path='/todo' element={<Todo/>} />
            <Route path='/counter' element={<Counter/>} />
            <Route path='/infoSyncContext/:id' element={<InfoSyncContext/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App