import { useEffect, useState } from 'react';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [errorNombre, setErrorNombre] = useState('');
  const [error, setError] = useState('');
  const [recarga, setRecarga] = useState(0);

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
  }, [recarga]);

  async function crear(e) {
    e.preventDefault();

    if (!nombre.trim()) {
      setErrorNombre('El nombre es obligatorio.');
      return;
    }

    try {
      await api.post('/categorias/', { nombre: nombre.trim() });
      setNombre('');
      setErrorNombre('');
      setError('');
      setRecarga((n) => n + 1);
    } catch (err) {
      const { campos, mensaje } = procesarError(err);
      setErrorNombre(campos.nombre?.[0] ?? '');
      setError(mensaje);
    }
  }

  return (
    <section className="gestion-page">
      <h1>Categorías</h1>

      {error && <p>{error}</p>}

      <div className="gestion-columnas">
        <form className="gestion-formulario" onSubmit={crear} noValidate>
          <h3>Nueva categoría</h3>

          <label>
            Nombre
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          {errorNombre && <small>{errorNombre}</small>}

          <button type="submit">Crear</button>
        </form>

        <div className="gestion-listado">
          <h2>Categorías registradas</h2>

          {categorias.length === 0 ? (
            <p>No hay categorías todavía.</p>
          ) : (
            <ul>
              {categorias.map((c) => (
                <li key={c.id}>{c.nombre}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}