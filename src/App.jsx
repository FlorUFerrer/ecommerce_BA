import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { CompareProvider } from './context/CompareContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/CartPage'
import Checkout from './pages/Checkout'
import Compare from './pages/Compare'
import NotFound from './pages/NotFound'

function App() {
  return (
    <CartProvider>
      <CompareProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </CompareProvider>
    </CartProvider>
  )
}

export default App
