import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function ArtistaPerfil() {
  const { id } = useParams();
  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargar() {
      try {
        const [a, o] = await Promise.all([
          api.get(`/artistas/${id}/`),
          api.get('/obras/', { params: { artista: id } }),
        ]);
        setArtista(a.data);
        setObras(o.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargar();
  }, [id]);

  if (error) {
    return (
      <>
        <p>{error}</p>
        <Link to="/artistas">← Volver a artistas</Link>
      </>
    );
  }
  if (!artista) return <p>Cargando artista…</p>;

  return (
    <section>
      <Link to="/artistas">← Volver a artistas</Link>
      <h1>{artista.nombre}</h1>
      {artista.imagen && <img src={artista.imagen} alt={artista.nombre} width="150" />}
      <p>{artista.biografia || 'Sin biografía.'}</p>
      <p>Contacto: {artista.contacto || 'no disponible'}</p>

      <h2>Obras ({obras.length})</h2>
      {obras.length === 0 ? (
        <p>Este artista aún no tiene obras.</p>
      ) : (
        <ul className="grid">
          {obras.map((o) => (
            <li key={o.id} className="card">
              {o.imagen && <img src={o.imagen} alt={o.titulo} width="120" />}
              <h3><Link to={`/obras/${o.id}`}>{o.titulo}</Link></h3>
              <p>{o.categoria?.nombre ?? 'Sin categoría'}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}