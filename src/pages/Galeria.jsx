import { useEffect, useState } from 'react';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function Galeria() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [filtroArtista, setFiltroArtista] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarObras() {
      try {
        const res = await api.get('/obras/');
        setObras(res.data); 
      } catch (e) {
        setError(procesarError(e).mensaje);
      } finally {
        setCargando(false);
      }
    }
    cargarObras();
  }, []);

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

  if (cargando) return <p>Cargando obras…</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Obras</h1>

      <label>
        Artista:{' '}
        <select value={filtroArtista} onChange={(e) => setFiltroArtista(e.target.value)}>
          <option value="">Todos</option>
          {artistas.map((a) => (
            <option key={a.id} value={a.id}>{a.nombre}</option>
          ))}
        </select>
      </label>

      {obras.length === 0 ? (
        <p>No hay obras que mostrar.</p>
      ) : (
        <ul>
          {obras.map((obra) => (
            <li key={obra.id}>
              {obra.imagen && <img src={obra.imagen} alt={obra.titulo} width="120" />}
              <h3>{obra.titulo}</h3>
              <p>{obra.artista?.nombre ?? 'Artista desconocido'}</p>
              <p>{obra.categoria?.nombre ?? 'Sin categoría'}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}