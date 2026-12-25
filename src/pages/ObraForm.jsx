import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores.js';

export default function ObraForm() {
  const navigate = useNavigate();
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [artista, setArtista] = useState('');
  const [categoria, setCategoria] = useState('');
  const [imagen, setImagen] = useState(null);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    async function cargarOpciones() {
      try {
        const [a, c] = await Promise.all([api.get('/artistas/'), api.get('/categorias/')]);
        setArtistas(a.data);
        setCategorias(c.data);
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargarOpciones();
  }, []);

  async function enviar(e) {
    e.preventDefault();

    const nuevos = {};
    if (!titulo.trim()) nuevos.titulo = 'El título es obligatorio.';
    if (!artista) nuevos.artista = 'Selecciona un artista.';
    if (Object.keys(nuevos).length > 0) {
      setErrores(nuevos);
      return;
    }

    
    const formData = new FormData();
    formData.append('titulo', titulo.trim());
    formData.append('descripcion', descripcion);
    formData.append('artista', artista);
    if (categoria) formData.append('categoria', categoria);
    if (imagen) formData.append('imagen', imagen);

    setEnviando(true);
    try {
      await api.post('/obras/', formData);
      navigate('/');
    } catch (err) {
      const { campos, mensaje } = procesarError(err);
      setErrores({
        titulo: campos.titulo?.[0],
        artista: campos.artista?.[0],
        imagen: campos.imagen?.[0],
      });
      setError(mensaje);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section>
      <Link to="/">← Volver a la galería</Link>
      <h1>Nueva obra</h1>
      {error && <p>{error}</p>}

      <form onSubmit={enviar} noValidate>
        <label>
          Título *
          <input value={titulo} maxLength={100} onChange={(e) => setTitulo(e.target.value)} />
        </label>
        {errores.titulo && <small>{errores.titulo}</small>}

        <label>
          Descripción
          <textarea value={descripcion} rows={3} onChange={(e) => setDescripcion(e.target.value)} />
        </label>

        <label>
          Artista *
          <select value={artista} onChange={(e) => setArtista(e.target.value)}>
            <option value="">Selecciona…</option>
            {artistas.map((a) => (
              <option key={a.id} value={a.id}>{a.nombre}</option>
            ))}
          </select>
        </label>
        {errores.artista && <small>{errores.artista}</small>}

        <label>
          Categoría
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Sin categoría</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </label>

        <label>
          Imagen
          <input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files[0] ?? null)} />
        </label>
        {errores.imagen && <small>{errores.imagen}</small>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar'}
        </button>
      </form>
    </section>
  );
}