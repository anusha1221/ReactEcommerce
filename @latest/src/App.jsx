import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Home from './Pages/Home'
import ProductDetails from './Pages/ProductDetails'
import Navbar from './Components/Navbar'


function App() {
  const [cart, setCart] = useState([]);


  const incrementCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);

      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const decrementCart = (product) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const totalCartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={totalCartCount} />
      <Routes>
        <Route path='/' element={<Home cart={cart}
          incrementCart={incrementCart}
          decrementCart={decrementCart} />} />
        <Route path='/products/:id' element={
          <ProductDetails
            cart={cart}
            incrementCart={incrementCart}
            decrementCart={decrementCart}
          />
        } />
      </Routes>

    </>
  )
}

export default App
