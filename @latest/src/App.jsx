
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import ProductDetails from './Pages/ProductDetails'
import Navbar from './Components/Navbar'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route
          path='/products/:id'
          element={<ProductDetails />}
        />
      </Routes>
    </CartProvider>
  )
}

export default App
