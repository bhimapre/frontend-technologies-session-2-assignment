import { ToastContainer } from 'react-toastify'
import './App.css'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import FilterCategory from './components/FilterCategory'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Cart from './components/Cart'

function App() {

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard />}></Route>
          <Route path='/Cart' element={<Cart />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
