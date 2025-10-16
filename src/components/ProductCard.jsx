import { Link } from 'react-router-dom'
import { useCompare } from '../context/CompareContext'
import { Button } from './Common'

const ProductCard = ({ product, onAddToCart }) => {
  const { addToCompare } = useCompare()

  const handleCompare = (e) => {
    e.preventDefault()
    addToCompare(product)
  }

  return (
    <div className="bg-background rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-primary-100">
      <div className="aspect-w-3 aspect-h-4 bg-primary-100">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-48 object-cover"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="text-primary-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-success">
            ${product.price}
          </span>
          <span className="text-sm text-primary-500 bg-primary-100 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        
        <div className="space-y-2">
          <div className="flex space-x-2">
            <Link 
              to={`/product/${product.id}`}
              className="flex-1 bg-primary-100 text-primary py-2 px-4 rounded text-center hover:bg-primary-200 transition-colors"
            >
              Ver Detalle
            </Link>
            <Button 
              onClick={() => onAddToCart(product)}
              variant="primary"
              size="medium"
              className="flex-1"
            >
              Agregar
            </Button>
          </div>
          <Button 
            onClick={handleCompare}
            variant="ghost"
            size="small"
            className="w-full"
          >
            Comparar
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
