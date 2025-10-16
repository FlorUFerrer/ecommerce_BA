import { Link } from 'react-router-dom'
import { Button } from '../components/Common'

const NotFound = () => {
  return (
    <div className="text-center py-16">
      <div className="text-8xl mb-6">🛍️</div>
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        ¡Oops! Página no encontrada
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        La página que buscas no existe. 
        Explora nuestros productos disponibles.
      </p>
      <div className="space-x-4">
        <Button 
          as={Link}
          to="/"
          variant="primary"
          size="large"
          className="inline-block"
        >
          Volver al Inicio
        </Button>
        <Button 
          as={Link}
          to="/products"
          variant="ghost"
          size="large"
          className="inline-block"
        >
          Ver Productos
        </Button>
      </div>
    </div>
  )
}

export default NotFound
