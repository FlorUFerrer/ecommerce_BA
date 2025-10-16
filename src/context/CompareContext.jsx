import { createContext, useContext, useState, useEffect } from 'react'

const CompareContext = createContext()

export const useCompare = () => {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare debe ser usado dentro de CompareProvider')
  }
  return context
}

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState([])

  useEffect(() => {
    const savedCompare = localStorage.getItem('shoponline-compare')
    if (savedCompare) {
      setCompareItems(JSON.parse(savedCompare))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('shoponline-compare', JSON.stringify(compareItems))
  }, [compareItems])

  const addToCompare = (product) => {
    if (compareItems.length >= 2) {
      alert('Solo puedes comparar máximo 2 productos')
      return
    }

    const existingItem = compareItems.find(item => item.id === product.id)
    if (existingItem) {
      alert('Este producto ya está en la comparación')
      return
    }

    setCompareItems(prev => [...prev, product])
    alert('Producto agregado a la comparación')
  }

  const removeFromCompare = (productId) => {
    setCompareItems(prev => prev.filter(item => item.id !== productId))
  }

  const clearCompare = () => {
    setCompareItems([])
  }

  const getCompareCount = () => {
    return compareItems.length
  }

  const value = {
    compareItems,
    addToCompare,
    removeFromCompare,
    clearCompare,
    getCompareCount
  }

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  )
}
