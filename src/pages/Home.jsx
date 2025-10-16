import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Button } from '../components/Common'

const Home = () => {
  const { getTotalItems } = useCart()

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-primary to-secondary rounded-lg text-white p-8 mb-8">
        <h1 className="text-4xl font-bold mb-4">🛍️ Bienvenido a ShopOnline</h1>
        <p className="text-xl mb-6">
          Descubre una amplia gama de productos de calidad. 
          Desde electrónicos hasta moda, encuentra todo lo que necesitas.
        </p>
        <Button 
          as={Link}
          to="/products"
          variant="primary"
          size="xl"
          className="inline-block"
        >
          Explorar Productos
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-background p-6 rounded-lg shadow-md text-center border border-primary-100">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold mb-2 text-primary">Productos de Calidad</h3>
          <p className="text-primary-600">
            Seleccionamos cuidadosamente cada producto para garantizar la mejor calidad.
          </p>
        </div>
        
        <div className="bg-background p-6 rounded-lg shadow-md text-center border border-primary-100">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="text-xl font-bold mb-2 text-primary">Envío Rápido</h3>
          <p className="text-primary-600">
            Recibe tus productos en tiempo récord con nuestro servicio de envío premium.
          </p>
        </div>
        
        <div className="bg-background p-6 rounded-lg shadow-md text-center border border-primary-100">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="text-xl font-bold mb-2 text-primary">Garantía de Satisfacción</h3>
          <p className="text-primary-600">
            Garantizamos tu satisfacción con devoluciones fáciles y soporte al cliente.
          </p>
        </div>
      </div>

      {getTotalItems() > 0 && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <div className="flex items-center">
            <span className="text-lg mr-2">🛒</span>
            <span>Tienes {getTotalItems()} productos en tu carrito</span>
            <Button 
              as={Link}
              to="/cart"
              variant="success"
              size="small"
              className="ml-4"
            >
              Ver Carrito
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
