import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import Inicio from './pages/Inicio';
import MiColeccion from './pages/MiColeccion';
import Equipos from './pages/Equipos';
//import { fetchFiguritas, updateFigurita, addFavorita } from './services/figuritasService';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar Responsive */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
          <div className="container">
            <Link className="navbar-brand" to="/">
              <i className="fas fa-futbol me-2"></i>
              Mundial 2026
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    <i className="fas fa-home me-1"></i> Inicio
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/coleccion">
                    <i className="fas fa-album me-1"></i> Mi Colección
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/equipos">
                    <i className="fas fa-users me-1"></i> Equipos
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/coleccion" element={<MiColeccion />} />
          <Route path="/equipos" element={<Equipos />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;