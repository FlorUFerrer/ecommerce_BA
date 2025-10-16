const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
      <span className="ml-3 text-lg text-primary-600">Cargando productos...</span>
    </div>
  )
}

export default LoadingSpinner
