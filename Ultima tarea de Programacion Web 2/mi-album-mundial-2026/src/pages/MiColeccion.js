import React, { useState, useEffect } from 'react';
import { figuritasCompletas } from '../data/figuritasCompletas';

function MiColeccion() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroSeleccion, setFiltroSeleccion] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  
  const figuritasOcultas = [
    "Jaziel Mengoa",
    "Pelé", 
    "Diego Maradona",
    "Johan Cruyff",
    "Zinedine Zidane",
    "Leandro Chavez",
    "Marta Vieira da Silva",
    "Mia Hamm",
    "Aitana Bonmatí",
    "Saki Kumagai"
  ];
  
  const [figuritas, setFiguritas] = useState(() => {
    const guardadas = localStorage.getItem('miColeccion');
    if (guardadas) {
      const datos = JSON.parse(guardadas);
      return datos.figuritas;
    }
    return figuritasCompletas.filter(f => !figuritasOcultas.includes(f.nombre));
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
    localStorage.setItem('miColeccion', JSON.stringify({
      figuritas: figuritas,
      encontradas: figuritasEncontradas
    }));
  }, [figuritas, figuritasEncontradas]);

  const verificarFiguritasOcultas = (terminoBusqueda) => {
    const terminoLower = terminoBusqueda.toLowerCase();
    let nuevasEncontradas = [...figuritasEncontradas];
    let algunaNueva = false;
    
    for (const nombreOculto of figuritasOcultas) {
      if (nuevasEncontradas.includes(nombreOculto)) continue;
      
      const nombreParts = nombreOculto.toLowerCase().split(' ');
      if (terminoLower.includes(nombreOculto.toLowerCase()) ||
          nombreParts.some(part => terminoLower.includes(part))) {
        
        nuevasEncontradas.push(nombreOculto);
        algunaNueva = true;
        
        const figuritaEncontrada = figuritasCompletas.find(f => f.nombre === nombreOculto);
        if (figuritaEncontrada && !figuritas.find(f => f.id === figuritaEncontrada.id)) {
          setFiguritas(prev => {
            const nuevaFigurita = { ...figuritaEncontrada, obtenida: false, favorita: false };
            return [...prev, nuevaFigurita];
          });
        }
      }
    }
    
    if (algunaNueva) {
      setFiguritasEncontradas(nuevasEncontradas);
      const nombresNuevos = nuevasEncontradas.filter(n => !figuritasEncontradas.includes(n));
      if (nombresNuevos.length > 0) {
        alert(`🎉 ¡Felicidades! Has encontrado la figurita secreta: ${nombresNuevos.join(', ')} 🎉`);
      }
    }
  };

    const obtenerFiguritasMostradas = () => {
    let resultado = [...figuritas];
    
    if (busqueda) {
      resultado = resultado.filter(f => 
        f.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        f.equipo.toLowerCase().includes(busqueda.toLowerCase())
      );
    }
    
    // IMPORTANTE: No ocultar secretas cuando hay filtro de estado
    if (!busqueda && filtroEstado === '') {
      resultado = resultado.filter(f => !figuritasOcultas.includes(f.nombre));
    }
    
    if (filtroSeleccion) {
      resultado = resultado.filter(f => f.equipo === filtroSeleccion);
    }
    
    if (filtroEstado === 'obtenida') {
      resultado = resultado.filter(f => f.obtenida === true);
    } else if (filtroEstado === 'faltante') {
      resultado = resultado.filter(f => f.obtenida === false);
    }
    
    return resultado;
  };

  const figuritasFiltradas = obtenerFiguritasMostradas();

  const toggleEstado = (id) => {
    setFiguritas(prevFiguritas => 
      prevFiguritas.map(fig => 
        fig.id === id ? { ...fig, obtenida: !fig.obtenida } : fig
      )
    );
  };

  const toggleFavorito = (id) => {
    setFiguritas(prevFiguritas =>
      prevFiguritas.map(fig =>
        fig.id === id ? { ...fig, favorita: !fig.favorita } : fig
      )
    );
  };

  const handleBusquedaChange = (e) => {
    const valor = e.target.value;
    setBusqueda(valor);
    if (valor) {
      verificarFiguritasOcultas(valor);
    }
  };

  const estadisticas = {
    total: figuritasCompletas.filter(f => !figuritasOcultas.includes(f.nombre)).length,
    obtenidas: figuritas.filter(f => f.obtenida === true).length,
    faltantes: figuritas.filter(f => f.obtenida === false).length,
    favoritas: figuritas.filter(f => f.favorita === true).length,
    ocultasEncontradas: figuritasEncontradas.length,
    totalOcultas: figuritasOcultas.length,
    porcentaje: Math.round((figuritas.filter(f => f.obtenida === true).length / 
      figuritasCompletas.filter(f => !figuritasOcultas.includes(f.nombre)).length) * 100)
  };

  const selecciones = [...new Set(figuritasCompletas.map(f => f.equipo))];

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4">
            <i className="fas fa-album me-2 text-primary"></i>
            Mi Colección
            {estadisticas.ocultasEncontradas > 0 && (
              <span className="badge bg-warning ms-3">
                🔥 {estadisticas.ocultasEncontradas}/{estadisticas.totalOcultas} Secretas
              </span>
            )}
          </h2>

          <div className="row mb-4">
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-primary text-white text-center">
                <div className="card-body">
                  <h4>{estadisticas.total}</h4>
                  <small>Total</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-success text-white text-center">
                <div className="card-body">
                  <h4>{estadisticas.obtenidas}</h4>
                  <small>Obtenidas</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-danger text-white text-center">
                <div className="card-body">
                  <h4>{estadisticas.faltantes}</h4>
                  <small>Faltantes</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-warning text-white text-center">
                <div className="card-body">
                  <h4>{estadisticas.favoritas}</h4>
                  <small>Favoritas</small>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-4 mb-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="🔍 Buscar..."
                    value={busqueda}
                    onChange={handleBusquedaChange}
                  />
                </div>
                <div className="col-md-4 mb-2">
                  <select 
                    className="form-select" 
                    value={filtroSeleccion} 
                    onChange={(e) => setFiltroSeleccion(e.target.value)}
                  >
                    <option value="">Todas las selecciones</option>
                    {selecciones.filter(s => s !== "???" && s !== "Leyenda").map(sel => (
                      <option key={sel} value={sel}>{sel}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4 mb-2">
                  <select 
                    className="form-select" 
                    value={filtroEstado} 
                    onChange={(e) => setFiltroEstado(e.target.value)}
                  >
                    <option value="">Todos los estados</option>
                    <option value="obtenida">✅ Obtenidas</option>
                    <option value="faltante">❌ Faltantes</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {(filtroSeleccion || filtroEstado || busqueda) && (
            <div className="text-end mb-3">
              <button 
                className="btn btn-sm btn-secondary"
                onClick={() => {
                  setFiltroSeleccion('');
                  setFiltroEstado('');
                  setBusqueda('');
                }}
              >
                <i className="fas fa-times me-1"></i> Limpiar filtros
              </button>
            </div>
          )}

          <div className="row">
            {figuritasFiltradas.length > 0 ? (
              figuritasFiltradas.map(figurita => (
                <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={figurita.id}>
                  <div className={`card h-100 shadow-sm ${!figurita.obtenida ? 'opacity-50' : ''} ${figuritasOcultas.includes(figurita.nombre) ? 'border-warning border-2' : ''}`}>
                    <div style={{ position: 'relative' }}>
                      <button
                        className="btn btn-sm"
                        onClick={() => toggleFavorito(figurita.id)}
                        style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 10 }}
                      >
                        <i className={`fas fa-star ${figurita.favorita ? 'text-warning' : 'text-white'}`}></i>
                      </button>
                    </div>
                    <div className="card-body">
                      {figuritasOcultas.includes(figurita.nombre) && (
                        <div className="text-center mb-2">
                          <span className="badge bg-warning text-dark">🔥 SECRETA</span>
                        </div>
                      )}
                      <h6 className="card-title text-truncate">{figurita.nombre}</h6>
                      <p className="card-text small">
                        <i className="fas fa-flag me-1"></i>
                        {figurita.equipo}<br />
                        <i className="fas fa-hashtag me-1"></i>
                        #{figurita.numero}
                      </p>
                      <span className={`badge ${figurita.obtenida ? 'bg-success' : 'bg-secondary'}`}>
                        {figurita.obtenida ? '✓ Obtenida' : '✗ Faltante'}
                      </span>
                    </div>
                    <div className="card-footer bg-transparent">
                      <button
                        className={`btn btn-sm w-100 ${figurita.obtenida ? 'btn-outline-danger' : 'btn-outline-success'}`}
                        onClick={() => toggleEstado(figurita.id)}
                      >
                        <i className={`fas ${figurita.obtenida ? 'fa-times' : 'fa-check'} me-1`}></i>
                        {figurita.obtenida ? 'Marcar como faltante' : 'Marcar como obtenida'}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted mt-5">
                <i className="fas fa-search fa-3x mb-3"></i>
                <p>No se encontraron figuritas</p>
                {busqueda && (
                  <p className="text-info">💡 No hay figuritas que coincidan con "{busqueda}"</p>
                )}
              </div>
            )}
          </div>
          
          {estadisticas.ocultasEncontradas > 0 && estadisticas.ocultasEncontradas < estadisticas.totalOcultas && (
            <div className="alert alert-warning text-center mt-4">
              🔥 Has encontrado {estadisticas.ocultasEncontradas} de {estadisticas.totalOcultas} figuritas secretas.
            </div>
          )}
          
          {estadisticas.ocultasEncontradas === estadisticas.totalOcultas && estadisticas.totalOcultas > 0 && (
            <div className="alert alert-success text-center mt-4">
              🎉 ¡INCREÍBLE! Has encontrado TODAS las figuritas secretas. 🏆
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MiColeccion;