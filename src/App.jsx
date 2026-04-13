import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Sobre from './pages/sobre/Sobre'
import Contato from './pages/contato/Contato'
import Produtos from './pages/produtos/Produtos'
import Stars from './pages/stars/Stars'
import './App.css'

function App() {
  return (
    <>
      <div className="app-shell">
        <header className="topbar">
          <h1>Constelações</h1>
          <nav className='menu'>
            <Link to="/">Home</Link>
            <Link to="/Sobre">Sobre</Link>
            <Link to="/Produtos">Produtos</Link>
            <Link to="/Contato">Contato</Link>
            <Link to="/Stars">Stars</Link>
          </nav>
        </header>

        <main className='content'>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/Sobre' element={<Sobre />}/>
            <Route path='/Produtos' element={<Produtos />}/>
            <Route path='/Contato' element={<Contato />}/>
            <Route path='/Stars' element={<Stars />}/>
          </Routes>
        </main>

      </div>
    </>
  )
}

export default App
