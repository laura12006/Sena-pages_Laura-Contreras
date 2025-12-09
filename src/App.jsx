import './App.css'
import senaLogo from './assets/720X720-logo-sena.jpg'


function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <img src={senaLogo} alt="SENA Logo" className="logo" />
        <h1>Bienvenidos al SENA</h1>
        <p>Tu portal de formación y oportunidades</p>
      </header>

      {/* Main content */}
      <main className="main">
        <div className="cards">
          <div className="card">
            <h2>Cursos</h2>
            <p>Explora los cursos disponibles y empieza a aprender hoy mismo.</p>
            <button>Ver Cursos</button>
          </div>

          <div className="card">
            <h2>Noticias</h2>
            <p>Mantente informado sobre las últimas noticias y eventos del SENA.</p>
            <button>Ver Noticias</button>
          </div>

          <div className="card">
            <h2>Contacto</h2>
            <p>¿Tienes dudas? Contáctanos y te ayudaremos a resolverlas.</p>
            <button>Contactar</button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 SENA - Todos los derechos reservados</p>
      </footer>
    </div>
  )
}

export default App

