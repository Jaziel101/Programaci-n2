import React, { useState, useEffect } from 'react';
import { equiposCompletos } from '../data/equiposCompletos';
import { figuritasCompletas } from '../data/figuritasCompletas';

function Equipos() {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);
  const [statsEquipos, setStatsEquipos] = useState([]);
  const [statsLeyenda, setStatsLeyenda] = useState(null);
  
  const [figuritas, setFiguritas] = useState(() => {
    const guardadas = localStorage.getItem('miColeccion');
    if (guardadas) {
      const datos = JSON.parse(guardadas);
      return datos.figuritas;
    }
    return figuritasCompletas;
  });

  const [figuritasEncontradas, setFiguritasEncontradas] = useState(() => {
    const guardadas = localStorage.getItem('miColeccion');
    if (guardadas) {
      const datos = JSON.parse(guardadas);
      return datos.encontradas || [];
    }
    return [];
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const guardadas = localStorage.getItem('miColeccion');
      if (guardadas) {
        const datos = JSON.parse(guardadas);
        setFiguritas(datos.figuritas);
        setFiguritasEncontradas(datos.encontradas || []);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const stats = equiposCompletos.map(equipo => {
      const figusEquipo = figuritas.filter(f => f.equipo === equipo.nombre);
      const obtenidas = figusEquipo.filter(f => f.obtenida === true).length;
      const total = figusEquipo.length;
      const porcentaje = total > 0 ? (obtenidas / total) * 100 : 0;
      
      return {
        ...equipo,
        totalFigus: total,
        obtenidas: obtenidas,
        faltantes: total - obtenidas,
        porcentaje: porcentaje,
        completado: porcentaje === 100 && total > 0
      };
    });
    setStatsEquipos(stats);
  }, [figuritas]);

  useEffect(() => {
    const figusLeyenda = figuritas.filter(f => f.equipo === "Leyenda" && figuritasEncontradas.includes(f.nombre));
    const obtenidas = figusLeyenda.filter(f => f.obtenida === true).length;
    const total = figusLeyenda.length;
    const porcentaje = total > 0 ? (obtenidas / total) * 100 : 0;
    
    if (total > 0) {
      setStatsLeyenda({
        id: 999,
        nombre: "Leyenda",
        bandera: "🏆",
        totalFigus: total,
        obtenidas: obtenidas,
        faltantes: total - obtenidas,
        porcentaje: porcentaje,
        completado: porcentaje === 100 && total > 0,
        jugadores: figusLeyenda
      });
    } else {
      setStatsLeyenda(null);
    }
  }, [figuritas, figuritasEncontradas]);

  const handleSeleccionEquipo = (equipo) => {
    let jugadores = [];
    if (equipo.nombre === "Leyenda") {
      jugadores = figuritas.filter(f => f.equipo === "Leyenda" && figuritasEncontradas.includes(f.nombre));
    } else {
      jugadores = figuritas.filter(f => f.equipo === equipo.nombre);
    }
    setEquipoSeleccionado({
      ...equipo,
      jugadores: jugadores,
      obtenidas: equipo.obtenidas,
      faltantes: equipo.faltantes,
      porcentaje: equipo.porcentaje
    });
  };

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">
        <i className="fas fa-users me-2 text-primary"></i>
        Selecciones Nacionales
      </h2>

      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Equipos</h5>
            </div>
            <div className="list-group list-group-flush">
              {statsEquipos.map(equipo => (
                <button
                  key={equipo.id}
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${equipoSeleccionado?.id === equipo.id ? 'active' : ''}`}
                  onClick={() => handleSeleccionEquipo(equipo)}
                >
                  <div>
                    <span className="me-2">{equipo.bandera}</span>
                    {equipo.nombre}
                    {equipo.completado && <i className="fas fa-check-circle ms-2 text-success"></i>}
                  </div>
                  <span className="badge bg-primary rounded-pill">{equipo.obtenidas}/{equipo.totalFigus}</span>
                </button>
              ))}
              
              {statsLeyenda && (
                <button
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${equipoSeleccionado?.id === statsLeyenda.id ? 'active' : ''}`}
                  onClick={() => handleSeleccionEquipo(statsLeyenda)}
                  style={{ backgroundColor: '#ffc10720', borderLeft: '3px solid #ffc107' }}
                >
                  <div>
                    <span className="me-2">🏆</span>
                    <strong>Leyenda</strong>
                    <span className="ms-2 badge bg-warning text-dark">🔥 SECRETAS</span>
                  </div>
                  <span className="badge bg-warning rounded-pill">{statsLeyenda.obtenidas}/{statsLeyenda.totalFigus}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-8">
          {equipoSeleccionado ? (
            <div className="card shadow-sm">
              <div className="card-header bg-info text-white">
                <div className="d-flex align-items-center">
                  <span className="display-6 me-3">{equipoSeleccionado.bandera}</span>
                  <div>
                    <h3 className="mb-0">{equipoSeleccionado.nombre}</h3>
                    <small>{equipoSeleccionado.nombre === "Leyenda" ? "Figuritas Especiales Encontradas" : "Selección Nacional"}</small>
                  </div>
                </div>
              </div>
              <div className="card-body">
                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <strong>Progreso de colección</strong>
                    <strong>{Math.round(equipoSeleccionado.porcentaje)}%</strong>
                  </div>
                  <div className="progress">
                    <div
                      className={`progress-bar ${equipoSeleccionado.porcentaje === 100 ? 'bg-success' : 'bg-primary'}`}
                      style={{ width: `${equipoSeleccionado.porcentaje}%` }}
                    ></div>
                  </div>
                  <div className="row mt-3 text-center">
                    <div className="col-6">
                      <div className="card bg-success text-white">
                        <div className="card-body">
                          <h4>{equipoSeleccionado.obtenidas}</h4>
                          <small>Figuritas Obtenidas</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="card bg-danger text-white">
                        <div className="card-body">
                          <h4>{equipoSeleccionado.faltantes}</h4>
                          <small>Figuritas Faltantes</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <h5 className="mb-3">
                  <i className="fas fa-users me-2"></i>
                  {equipoSeleccionado.nombre === "Leyenda" ? "Figuritas Secretas Encontradas" : "Jugadores"}
                </h5>
                <div className="row">
                  {equipoSeleccionado.jugadores && equipoSeleccionado.jugadores.length > 0 ? (
                    equipoSeleccionado.jugadores.map(jugador => (
                      <div className="col-md-6 mb-3" key={jugador.id}>
                        <div className="card h-100">
                          <div className="row g-0">
                            <div className="col-4">
                              <div className={equipoSeleccionado.nombre === "Leyenda" ? "bg-warning d-flex align-items-center justify-content-center h-100" : "bg-primary d-flex align-items-center justify-content-center h-100"} style={{ minHeight: '100px' }}>
                                <i className={`fas ${equipoSeleccionado.nombre === "Leyenda" ? 'fa-star fa-3x text-dark' : 'fa-futbol fa-3x text-white'}`}></i>
                              </div>
                            </div>
                            <div className="col-8">
                              <div className="card-body">
                                <h6 className="card-title">{jugador.nombre}</h6>
                                <p className="card-text small">
                                  <i className="fas fa-hashtag me-1"></i>#{jugador.numero}
                                </p>
                                <span className={`badge ${jugador.obtenida ? 'bg-success' : 'bg-secondary'}`}>
                                  {jugador.obtenida ? '✓ Obtenida' : '✗ Faltante'}
                                </span>
                                {jugador.favorita && (
                                  <span className="badge bg-warning ms-2">
                                    <i className="fas fa-star"></i> Favorita
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-12 text-center text-muted">
                      <p>No hay figuritas para mostrar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="card shadow-sm">
              <div className="card-body text-center text-muted py-5">
                <i className="fas fa-hand-point-left fa-3x mb-3"></i>
                <p>Selecciona un equipo para ver sus jugadores y estadísticas</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Equipos;