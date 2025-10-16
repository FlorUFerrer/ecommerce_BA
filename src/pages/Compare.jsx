import { useCompare } from '../context/CompareContext'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { Button } from '../components/Common'

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare } = useCompare()
  const { addToCart } = useCart()

  if (compareItems.length === 0) {
    return (
      <div className="text-center py-16">   
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Comparar Productos
        </h1>
        <p className="text-gray-600 mb-8">
          No tienes productos para comparar. Agrega algunos productos desde el catálogo.
        </p>
        <Button 
          as={Link}
          to="/products"
          variant="secondary"
          size="large"
          className="inline-block"
        >
          Ver Productos
        </Button>
      </div>
    )
  }

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Comparar Productos
          </h1>
          <p className="text-gray-600">
            Compara las características de tus productos seleccionados
          </p>
        </div>
        <Button 
          onClick={clearCompare}
          variant="danger"
          size="medium"
        >
          Limpiar Comparación
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {compareItems.map((product, index) => (
            <div key={product.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  Producto {index + 1}
                </h3>
                <button 
                  onClick={() => removeFromCompare(product.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  ✕ Eliminar
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-700">Título:</h4>
                    <p className="text-gray-600">{product.title}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Precio:</h4>
                    <p className="text-success font-bold text-xl">${product.price}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Categoría:</h4>
                    <p className="text-gray-600">{product.category}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Descripción:</h4>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Calificación:</h4>
                    <div className="flex items-center">
                      <div className="flex text-yellow-400 mr-2">
                        {'★'.repeat(Math.round(product.rating?.rate || 0))}
                      </div>
                      <span className="text-gray-600">
                        {product.rating?.rate || 'N/A'} ({product.rating?.count || 0} reseñas)
                      </span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      variant="primary"
                      size="medium"
                      className="w-full"
                    >
                      Agregar al Carrito
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {compareItems.length === 2 && (
          <div className="p-6 bg-gray-50 border-t">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Resumen de Comparación
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded border">
                <h4 className="font-semibold mb-2">Mejor Precio:</h4>
                <p className="text-green-600 font-bold">
                  {compareItems[0].price < compareItems[1].price 
                    ? compareItems[0].title 
                    : compareItems[1].title
                  } - ${Math.min(compareItems[0].price, compareItems[1].price)}
                </p>
              </div>
              <div className="bg-white p-4 rounded border">
                <h4 className="font-semibold mb-2">Mejor Calificación:</h4>
                <p className="text-blue-600 font-bold">
                  {(compareItems[0].rating?.rate || 0) > (compareItems[1].rating?.rate || 0)
                    ? compareItems[0].title 
                    : compareItems[1].title
                  } - {Math.max(compareItems[0].rating?.rate || 0, compareItems[1].rating?.rate || 0)} ⭐
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Compare
