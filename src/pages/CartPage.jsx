import Cart from '../components/Cart'

const CartPage = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Mi Carrito
        </h1>
        <p className="text-gray-600">
          Revisa los productos que has seleccionado antes de proceder al pago.
        </p>
      </div>
      
      <Cart />
    </div>
  )
}

export default CartPage
