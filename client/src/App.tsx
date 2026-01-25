import { ToastContainer } from 'react-toastify'
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Cart from './components/Cart'
import Checkout from './components/Checkout'

function App() {

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard />}></Route>
          <Route path='/Cart' element={<Cart />}></Route>
          <Route path='checkout' element={<Checkout />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
