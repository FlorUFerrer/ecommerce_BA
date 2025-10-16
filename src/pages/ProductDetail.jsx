import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useCompare } from '../context/CompareContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { Button } from '../components/Common'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()
  const { addToCompare } = useCompare()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!response.ok) {
          throw new Error('Producto no encontrado')
        }
        
        const data = await response.json()
        
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product)
  }

  const handleCompare = () => {
    addToCompare(product)
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">Error</div>
        <p className="text-gray-600 mb-4">{error}</p>
        <button 
          onClick={() => navigate('/products')}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Volver a Productos
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:text-blue-800 flex items-center"
      >
        ← Volver
      </button>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-96 object-cover"
            />
          </div>
          
          <div className="md:w-1/2 p-8">
            <div className="mb-4">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>
            
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <span className="text-3xl font-bold text-success mr-2">
                  ${product.price}
                </span>
                <span className="text-gray-500">USD</span>
              </div>
              
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  {'★'.repeat(5)}
                </div>
                <span className="ml-2 text-gray-600">
                  ({product.rating?.count || 0} reseñas)
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <Button 
                onClick={handleAddToCart}
                variant="primary"
                size="large"
                className="w-full"
              >
                Agregar al Carrito
              </Button>
              
              <Button 
                onClick={handleCompare}
                variant="ghost"
                size="medium"
                className="w-full"
              >
                Comparar Producto
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
