import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function ArtistaForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [biografia, setBiografia] = useState('');
  const [contacto, setContacto] = useState('');
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!editando) return;
    async function cargarArtista() {
      try {
        const { data } = await api.get(`/artistas/${id}/`);
        setNombre(data.nombre);
        setBiografia(data.biografia ?? '');
        setContacto(data.contacto ?? '');
      } catch (e) {
        setError(procesarError(e).mensaje);
      }
    }
    cargarArtista();
  }, [id, editando]);

  async function enviar(e) {
    e.preventDefault();

    const nuevos = {};
    if (!nombre.trim()) nuevos.nombre = 'El nombre es obligatorio.';
    if (contacto && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto)) {
      nuevos.contacto = 'Ingresa un correo válido.';
    }
    if (Object.keys(nuevos).length > 0) {
      setErrores(nuevos);
      return;
    }

    setEnviando(true);
    try {
      const datos = { nombre: nombre.trim(), biografia, contacto };
      if (editando) await api.patch(`/artistas/${id}/`, datos);
      else await api.post('/artistas/', datos);
      navigate('/artistas');
    } catch (err) {
      const { campos, mensaje } = procesarError(err);
      setErrores({ nombre: campos.nombre?.[0], contacto: campos.contacto?.[0] });
      setError(mensaje);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section>
      <Link to="/artistas">← Volver a artistas</Link>
      <h1>{editando ? 'Editar artista' : 'Nuevo artista'}</h1>
      {error && <p>{error}</p>}

      <form onSubmit={enviar} noValidate>
        <label>
          Nombre *
          <input value={nombre} maxLength={100} onChange={(e) => setNombre(e.target.value)} />
        </label>
        {errores.nombre && <small>{errores.nombre}</small>}

        <label>
          Biografía
          <textarea value={biografia} rows={4} onChange={(e) => setBiografia(e.target.value)} />
        </label>

        <label>
          Contacto (correo)
          <input value={contacto} onChange={(e) => setContacto(e.target.value)} />
        </label>
        {errores.contacto && <small>{errores.contacto}</small>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar'}
        </button>
      </form>
    </section>
  );
}