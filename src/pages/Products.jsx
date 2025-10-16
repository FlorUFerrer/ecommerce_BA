import ProductList from '../components/ProductList'

const Products = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Catálogo de Productos
        </h1>
        <p className="text-gray-600">
          Explora nuestra amplia gama de productos de calidad para todas tus necesidades.
        </p>
      </div>
      
      <ProductList />
    </div>
  )
}

export default Products
