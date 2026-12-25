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

  if (cargando) return <p>Cargando artistas…</p>;

  return (
    <section>
      <h1>Artistas</h1>
      {error && <p>{error}</p>}

      {artistas.length === 0 ? (
        <p>No hay artistas todavía.</p>
      ) : (
        <ul>
          {artistas.map((a) => (
            <li key={a.id}>
              <Link to={`/artistas/${a.id}`}>{a.nombre}</Link>
              <p>{a.contacto || 'Sin contacto'}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}