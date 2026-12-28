import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function Artistas() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarArtistas() {
      try {
        const res = await api.get('/artistas/');
        setArtistas(res.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      } finally {
        setCargando(false);
      }
    }
    cargarArtistas();
  }, []);

  async function eliminarArtista(artista) {
    const ok = confirm(
      `¿Eliminar a ${artista.nombre}? También se eliminarán TODAS sus obras y los comentarios de esas obras.`,
    );

    if (!ok) return;

    try {
      await api.delete(`/artistas/${artista.id}/`);
      setArtistas((previos) => previos.filter((a) => a.id !== artista.id));
    } catch (e) {
      const { status, mensaje } = procesarError(e);

      if (status === 404) {
        setArtistas((previos) => previos.filter((a) => a.id !== artista.id));
      } else {
        setError(mensaje);
      }
    }
  }

  if (cargando) return <p>Cargando artistas…</p>;

  return (
    <section>
      <div className="encabezado">
        <h1>Artistas</h1>
        <Link to="/artistas/nuevo" className="btn btn-nuevo">
          + Nuevo artista
        </Link>
      </div>

      {error && <p>{error}</p>}

      {artistas.length === 0 ? (
        <p>No hay artistas todavía.</p>
      ) : (
        <ul>
          {artistas.map((a) => (
            <li key={a.id}>
              <Link to={`/artistas/${a.id}`}>{a.nombre}</Link>
              <p>{a.contacto || 'Sin contacto'}</p>
              <Link to={`/artistas/${a.id}/editar`}>Editar</Link>{' '}
              <button type="button" onClick={() => eliminarArtista(a)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}