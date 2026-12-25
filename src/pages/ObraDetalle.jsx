import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function ObraDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [obra, setObra] = useState(null);
  const [error, setError] = useState('');
  const [recarga, setRecarga] = useState(0);
  const [autor, setAutor] = useState('');
  const [texto, setTexto] = useState('');
  const [errores, setErrores] = useState({});
  const [mensajeForm, setMensajeForm] = useState('');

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
  }, [id, recarga]);

  async function comentar(e) {
    e.preventDefault();

    const nuevos = {};
    if (!autor.trim()) nuevos.autor = 'Escribe tu nombre.';
    if (!texto.trim()) nuevos.texto = 'El comentario no puede estar vacío.';
    if (Object.keys(nuevos).length > 0) {
      setErrores(nuevos);
      return;
    }

    try {
      await api.post('/comentarios/', {
        autor: autor.trim(),
        obra: Number(id),
        texto: texto.trim(),
      });
      setAutor('');
      setTexto('');
      setErrores({});
      setMensajeForm('');
      setRecarga((n) => n + 1);
    } catch (err) {
      const { campos, mensaje } = procesarError(err);
      setErrores({ autor: campos.autor?.[0], texto: campos.texto?.[0] });
      setMensajeForm(mensaje);
    }
  }

  async function eliminarComentario(comentario) {
    if (!confirm('¿Eliminar este comentario?')) return;
    try {
      await api.delete(`/comentarios/${comentario.id}/`);
    } catch (err) {
      const { status, mensaje } = procesarError(err);
      if (status !== 404) {
        setMensajeForm(mensaje);
        return;
      }
    }
    setRecarga((n) => n + 1);
  }

  async function eliminarObra() {
    if (!confirm('¿Eliminar esta obra y todos sus comentarios?')) return;
    try {
      await api.delete(`/obras/${id}/`);
      navigate('/');
    } catch (err) {
      const { status, mensaje } = procesarError(err);
      if (status === 404) navigate('/');
      else setError(mensaje);
    }
  }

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

      {obra.imagen && <img src={obra.imagen} alt={obra.titulo} width="300" />}

      <p>Artista: {obra.artista?.nombre ?? 'Artista desconocido'}</p>
      <p>Categoría: {obra.categoria?.nombre ?? 'Sin categoría'}</p>
      <p>{obra.descripcion || 'Sin descripción.'}</p>

      <p>
        <Link to={`/obras/${obra.id}/editar`}>Editar obra</Link>{' '}
        <button type="button" onClick={eliminarObra}>Eliminar obra</button>
      </p>

      <h2>Comentarios ({obra.comentarios?.length ?? 0})</h2>
      {obra.comentarios?.length ? (
        <ul>
          {obra.comentarios.map((c) => (
            <li key={c.id}>
              <strong>{c.autor}:</strong> {c.texto}{' '}
              <small>· {new Date(c.fecha).toLocaleDateString('es-CL')}</small>{' '}
              <button type="button" onClick={() => eliminarComentario(c)}>Eliminar</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Aún no hay comentarios.</p>
      )}

      <form onSubmit={comentar} noValidate>
        <h3>Agregar comentario</h3>
        {mensajeForm && <p>{mensajeForm}</p>}

        <label>
          Tu nombre
          <input value={autor} maxLength={100} onChange={(e) => setAutor(e.target.value)} />
        </label>
        {errores.autor && <small>{errores.autor}</small>}

        <label>
          Comentario
          <textarea value={texto} rows={3} onChange={(e) => setTexto(e.target.value)} />
        </label>
        {errores.texto && <small>{errores.texto}</small>}

        <button type="submit">Comentar</button>
      </form>
    </section>
  );
}