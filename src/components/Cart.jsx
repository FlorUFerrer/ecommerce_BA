import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { Button } from './Common'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <div className="bg-background rounded-lg shadow-md p-8 text-center border border-primary-100">        
        <h2 className="text-2xl font-bold text-primary mb-2">Tu carrito está vacío</h2>
        <p className="text-primary-500 mb-6">Agrega algunos productos de ShopOnline</p>
        <Button 
          as={Link}
          to="/products"
          variant="secondary"
          size="large"
        >
          Ver Productos
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-background rounded-lg shadow-md overflow-hidden border border-primary-100">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-primary">Carrito de Compras</h2>
      </div>
      
      <div className="divide-y">
        {cart.map(item => (
          <div key={item.id} className="p-6 flex items-center space-x-4">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-16 h-16 object-cover rounded"
            />
            
            <div className="flex-1">
              <h3 className="font-semibold text-primary">{item.title}</h3>
              <p className="text-primary-500 text-sm">${item.price} c/u</p>
            </div>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold text-primary">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center"
              >
                +
              </button>
            </div>
            
            <div className="text-right">
              <p className="font-bold text-lg text-success">${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-6 bg-primary-50 border-t">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-semibold text-primary">Total:</span>
          <span className="text-2xl font-bold text-success">
            ${getTotalPrice().toFixed(2)}
          </span>
        </div>
        
        <div className="flex space-x-3">
          <Button 
            as={Link}
            to="/products"
            variant="ghost"
            size="large"
            className="flex-1 text-center"
          >
            Seguir Comprando
          </Button>
          <Button 
            as={Link}
            to="/checkout"
            variant="secondary"
            size="large"
            className="flex-1 text-center"
          >
            Proceder al Pago
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Cart
