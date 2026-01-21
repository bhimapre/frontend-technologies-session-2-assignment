import { ToastContainer } from 'react-toastify'
import './App.css'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import FilterCategory from './components/FilterCategory'

function App() {

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
      <Navbar />
      <FilterCategory />
      <ProductCard />
    </>
  )
}

export default App
