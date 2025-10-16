import Navbar from './Navbar'

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-primary text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-2">ShopOnline</h3>
          <p className="text-primary-200">
            Tu tienda online de confianza con los mejores productos
          </p>
          <p className="text-primary-300 mt-2 text-sm">
            © 2024 ShopOnline. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
