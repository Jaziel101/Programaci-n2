import React, { useState, useEffect } from 'react';
import { figuritasCompletas } from '../data/figuritasCompletas';
import { equiposCompletos } from '../data/equiposCompletos';

function Inicio() {
  const [stats, setStats] = useState({
    total: 0,
    obtenidas: 0,
    faltantes: 0,
    equiposCompletados: 0
  });
  const [loading, setLoading] = useState(true);

  const cargarEstadisticas = () => {
    const guardadas = localStorage.getItem('miColeccion');
    let figuritas = figuritasCompletas;
    let encontradas = [];
    
    if (guardadas) {
      const datos = JSON.parse(guardadas);
      figuritas = datos.figuritas;
      encontradas = datos.encontradas || [];
    }
    
    const total = figuritas.length;
    const obtenidas = figuritas.filter(f => f.obtenida === true).length;
    const faltantes = total - obtenidas;
    
    const equiposNormales = equiposCompletos.filter(equipo => {
      const figusEquipo = figuritas.filter(f => f.equipo === equipo.nombre);
      const obtenidasEquipo = figusEquipo.filter(f => f.obtenida === true).length;
      return obtenidasEquipo === figusEquipo.length && figusEquipo.length > 0;
    }).length;
    
    const figusLeyenda = figuritas.filter(f => f.equipo === "Leyenda" && encontradas.includes(f.nombre));
    const obtenidasLeyenda = figusLeyenda.filter(f => f.obtenida === true).length;
    const leyendaCompletado = figusLeyenda.length > 0 && obtenidasLeyenda === figusLeyenda.length;
    
    const equiposCompletados = equiposNormales + (leyendaCompletado ? 1 : 0);
    
    setStats({ total, obtenidas, faltantes, equiposCompletados });
    setLoading(false);
  };

  useEffect(() => {
    setTimeout(() => {
      cargarEstadisticas();
    }, 500);
    
    const handleStorageChange = () => {
      cargarEstadisticas();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const progreso = (stats.obtenidas / stats.total) * 100;

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3">Cargando tu colección...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid p-0">
      <div className="banner-principal text-white text-center py-5" style={{
        background: 'linear-gradient(135deg, #1a5d9c 0%, #2e86c1 100%)',
        marginBottom: '2rem'
      }}>
        <div className="container">
          <i className="fas fa-trophy fa-3x mb-3"></i>
          <h1 className="display-4 fw-bold">Mi Álbum del Mundial 2026</h1>
          <p className="lead">Colecciona todas las figuritas de tu selección favorita</p>
          <div className="progress mb-3" style={{ height: '10px', maxWidth: '500px', margin: '0 auto' }}>
            <div className="progress-bar bg-warning" style={{ width: `${progreso}%` }}></div>
          </div>
          <p className="mb-0">Progreso total: {progreso.toFixed(1)}%</p>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row mb-5">
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <i className="fas fa-medal fa-3x text-primary mb-3"></i>
                <h3 className="card-title">{stats.total}</h3>
                <p className="card-text text-muted">Total Figuritas</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm h-100 text-center bg-success text-white">
              <div className="card-body">
                <i className="fas fa-check-circle fa-3x mb-3"></i>
                <h3 className="card-title">{stats.obtenidas}</h3>
                <p className="card-text">Figuritas Obtenidas</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm h-100 text-center bg-danger text-white">
              <div className="card-body">
                <i className="fas fa-times-circle fa-3x mb-3"></i>
                <h3 className="card-title">{stats.faltantes}</h3>
                <p className="card-text">Figuritas Faltantes</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">
              <i className="fas fa-star me-2"></i>
              Equipos Completados
            </h4>
          </div>
          <div className="card-body">
            <div className="row">
              {(() => {
                const guardadas = localStorage.getItem('miColeccion');
                let figuritas = figuritasCompletas;
                let encontradas = [];
                if (guardadas) {
                  const datos = JSON.parse(guardadas);
                  figuritas = datos.figuritas;
                  encontradas = datos.encontradas || [];
                }
                
                const equiposCompletadosArray = [];
                
                equiposCompletos.forEach(equipo => {
                  const figusEquipo = figuritas.filter(f => f.equipo === equipo.nombre);
                  const obtenidasEquipo = figusEquipo.filter(f => f.obtenida === true).length;
                  const completado = obtenidasEquipo === figusEquipo.length && figusEquipo.length > 0;
                  
                  if (completado) {
                    equiposCompletadosArray.push(
                      <div className="col-md-4 col-lg-3 mb-3" key={equipo.id}>
                        <div className="card border-success">
                          <div className="card-body text-center">
                            <span className="display-4">{equipo.bandera}</span>
                            <h5 className="mt-2">{equipo.nombre}</h5>
                            <span className="badge bg-success">Completado ✓</span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                });
                
                const figusLeyenda = figuritas.filter(f => f.equipo === "Leyenda" && encontradas.includes(f.nombre));
                const obtenidasLeyenda = figusLeyenda.filter(f => f.obtenida === true).length;
                const leyendaCompletado = figusLeyenda.length > 0 && obtenidasLeyenda === figusLeyenda.length;
                
                if (leyendaCompletado) {
                  equiposCompletadosArray.push(
                    <div className="col-md-4 col-lg-3 mb-3" key="leyenda">
                      <div className="card border-warning bg-warning bg-opacity-25">
                        <div className="card-body text-center">
                          <span className="display-4">🏆</span>
                          <h5 className="mt-2">Leyenda</h5>
                          <span className="badge bg-warning text-dark">Completado ✓</span>
                        </div>
                      </div>
                    </div>
                  );
                }
                
                return equiposCompletadosArray;
              })()}
              {stats.equiposCompletados === 0 && (
                <div className="col-12 text-center text-muted">
                  <p>Aún no has completado ningún equipo</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card shadow-sm mt-4">
          <div className="card-header bg-info text-white">
            <h4 className="mb-0">
              <i className="fas fa-clock me-2"></i>
              Últimas Figuritas Obtenidas
            </h4>
          </div>
          <div className="card-body">
            <div className="row">
              {(() => {
                const guardadas = localStorage.getItem('miColeccion');
                let figuritas = figuritasCompletas;
                if (guardadas) {
                  const datos = JSON.parse(guardadas);
                  figuritas = datos.figuritas;
                }
                const ultimas = figuritas.filter(f => f.obtenida === true).slice(0, 4);
                
                if (ultimas.length === 0) {
                  return (
                    <div className="col-12 text-center text-muted">
                      <p>Aún no has obtenido ninguna figurita</p>
                    </div>
                  );
                }
                
                return ultimas.map(figurita => (
                  <div className="col-md-3 col-6 mb-3" key={figurita.id}>
                    <div className="card h-100">
                      <div className={figurita.equipo === "Leyenda" ? "bg-warning d-flex align-items-center justify-content-center" : "bg-primary d-flex align-items-center justify-content-center"} style={{ height: '150px' }}>
                        <i className={`fas ${figurita.equipo === "Leyenda" ? 'fa-star fa-4x text-dark' : 'fa-futbol fa-4x text-white'}`}></i>
                      </div>
                      <div className="card-body text-center">
                        <h6 className="card-title">{figurita.nombre}</h6>
                        <p className="card-text small">{figurita.equipo}</p>
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;