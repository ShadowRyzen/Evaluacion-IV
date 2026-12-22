import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function ObraDetalle() {
  const { id } = useParams();
  const [obra, setObra] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarObra() {
      try {
        const res = await api.get(`/obras/${id}/`);
        setObra(res.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargarObra();
  }, [id]);

  if (error) {
    return (
      <>
        <p>{error}</p>
        <Link to="/">← Volver a la galería</Link>
      </>
    );
  }
  if (!obra) return <p>Cargando obra…</p>;

  return (
    <section>
      <Link to="/">← Volver a la galería</Link>
      <h1>{obra.titulo}</h1>
    </section>
  );
}