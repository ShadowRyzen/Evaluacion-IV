import { useEffect, useState } from 'react';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function Galeria() {
  const [obras, setObras] = useState([]);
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

  if (cargando) return <p>Cargando obras…</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Obras</h1>
      <p>{obras.length} obras cargadas</p>
    </section>
  );
}