import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';
import { procesarError } from '../utils/errores';

export default function Galeria() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtroArtista, setFiltroArtista] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarArtistas() {
      try {
        const res = await api.get('/artistas/');
        setArtistas(res.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargarArtistas();
  }, []);

  useEffect(() => {
    async function cargarCategorias() {
      try {
        const res = await api.get('/categorias/');
        setCategorias(res.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargarCategorias();
  }, []);

  useEffect(() => {
    async function cargarObras() {
      setCargando(true);
      try {
        const res = await api.get('/obras/', {
          params: {
            artista: filtroArtista || undefined,
            categoria: filtroCategoria || undefined,
          },
        });
        setObras(res.data);
        setError('');
      } catch (e) {
        setError(procesarError(e).mensaje);
      } finally {
        setCargando(false);
      }
    }
    cargarObras();
  }, [filtroArtista, filtroCategoria]);

  async function eliminarObra(obra) {
    if (!confirm(`¿Eliminar "${obra.titulo}" y sus comentarios?`)) return;
    try {
      await api.delete(`/obras/${obra.id}/`); // 204 sin cuerpo
      setObras((previas) => previas.filter((o) => o.id !== obra.id));
    } catch (e) {
      const { status, mensaje } = procesarError(e);
      if (status === 404) {
        // Ya no existe: la sacamos de la lista igual
        setObras((previas) => previas.filter((o) => o.id !== obra.id));
      } else {
        setError(mensaje);
      }
    }
  }

  return (
    <section>
      <div className="encabezado">
        <h1>Obras</h1>
        <Link to="/obras/nueva" className="btn">+ Nueva obra</Link>
      </div>

      <div className="filtros">
        <label>
          Artista:{' '}
          <select value={filtroArtista} onChange={(e) => setFiltroArtista(e.target.value)}>
            <option value="">Todos</option>
            {artistas.map((a) => (
              <option key={a.id} value={a.id}>{a.nombre}</option>
            ))}
          </select>
        </label>

        <label>
          Categoría:{' '}
          <select value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p>{error}</p>}

      {cargando ? (
        <p>Cargando obras…</p>
      ) : obras.length === 0 ? (
        <p>No hay obras que mostrar.</p>
      ) : (
        <ul className="grid">
          {obras.map((obra) => (
            <li key={obra.id} className="card">
              {obra.imagen && <img src={obra.imagen} alt={obra.titulo} />}
              <h3><Link to={`/obras/${obra.id}`}>{obra.titulo}</Link></h3>
              <p>{obra.artista?.nombre ?? 'Artista desconocido'}</p>
              <p>{obra.categoria?.nombre ?? 'Sin categoría'}</p>
              <button type="button" onClick={() => eliminarObra(obra)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}