import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useCompare } from '../context/CompareContext'

const Navbar = () => {
  const { getTotalItems } = useCart()
  const { getCompareCount } = useCompare()

  return (
    <nav className="bg-primary shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-white text-2xl font-bold hover:text-primary-200 transition-colors">
            ShopOnline
          </Link>
          
          <div className="flex space-x-6">
            <Link 
              to="/" 
              className="text-white hover:text-primary-200 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link 
              to="/products" 
              className="text-white hover:text-primary-200 transition-colors font-medium"
            >
              Productos
            </Link>
            <Link 
              to="/compare" 
              className="text-white hover:text-blue-200 transition-colors font-medium relative"
            >
              Comparar
              {getCompareCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCompareCount()}
                </span>
              )}
            </Link>
            <Link 
              to="/cart" 
              className="text-white hover:text-blue-200 transition-colors font-medium relative"
            >
              Carrito
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
