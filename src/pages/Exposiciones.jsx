import { useEffect, useState } from 'react';
import api from '../api';
import { procesarError } from '../utils/errores';

export default function Exposiciones() {
  const [exposiciones, setExposiciones] = useState([]);
  const [obras, setObras] = useState([]);
  const [error, setError] = useState('');
  const [recarga, setRecarga] = useState(0);

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [seleccion, setSeleccion] = useState([]);
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    async function cargarDatos() {
      try {
        const [e, o] = await Promise.all([
          api.get('/exposiciones/'),
          api.get('/obras/'),
        ]);

        setExposiciones(e.data);
        setObras(o.data);
      } catch (err) {
        setError(procesarError(err).mensaje);
      }
    }

    cargarDatos();
  }, [recarga]);

  function alternarObra(obraId) {
    setSeleccion((previa) =>
      previa.includes(obraId)
        ? previa.filter((x) => x !== obraId)
        : [...previa, obraId],
    );
  }

  async function crear(e) {
    e.preventDefault();
    setMensaje('');

    const nuevos = {};

    if (!titulo.trim()) nuevos.titulo = 'El título es obligatorio.';
    if (!fechaInicio) nuevos.fechaInicio = 'Indica la fecha de inicio.';
    if (!fechaFin) nuevos.fechaFin = 'Indica la fecha de término.';

    if (fechaInicio && fechaFin && fechaFin < fechaInicio) {
      nuevos.fechaFin = 'La fecha de término no puede ser anterior al inicio.';
    }

    if (seleccion.length === 0) {
      nuevos.obras = 'Selecciona al menos una obra.';
    }

    if (Object.keys(nuevos).length > 0) {
      setErrores(nuevos);
      return;
    }

    try {
      await api.post('/exposiciones/', {
        titulo: titulo.trim(),
        descripcion,
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
        obras: seleccion,
      });

      setTitulo('');
      setDescripcion('');
      setFechaInicio('');
      setFechaFin('');
      setSeleccion([]);
      setErrores({});
      setError('');
      setMensaje('Exposición creada.');
      setRecarga((n) => n + 1);
    } catch (err) {
      const { campos, mensaje: msg } = procesarError(err);

      setErrores({
        titulo: campos.titulo?.[0],
        fechaInicio: campos.fecha_inicio?.[0],
        fechaFin: campos.fecha_fin?.[0],
        obras: campos.obras?.[0],
      });

      setError(msg);
    }
  }

  return (
    <section className="gestion-page">
      <h1>Exposiciones</h1>

      {error && <p>{error}</p>}

      <div className="gestion-columnas">
        <form className="gestion-formulario" onSubmit={crear} noValidate>
          <h3>Nueva exposición</h3>

          {mensaje && <p>{mensaje}</p>}

          <label>
            Título *
            <input
              value={titulo}
              maxLength={100}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </label>
          {errores.titulo && <small>{errores.titulo}</small>}

          <label>
            Descripción
            <textarea
              value={descripcion}
              rows={2}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </label>

          <label>
            Inicio *
            <input
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
            />
          </label>
          {errores.fechaInicio && <small>{errores.fechaInicio}</small>}

          <label>
            Término *
            <input
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
            />
          </label>
          {errores.fechaFin && <small>{errores.fechaFin}</small>}

          <fieldset>
            <legend>Obras *</legend>

            {obras.map((o) => (
              <label key={o.id}>
                <input
                  type="checkbox"
                  checked={seleccion.includes(o.id)}
                  onChange={() => alternarObra(o.id)}
                />
                {o.titulo}
              </label>
            ))}
          </fieldset>

          {errores.obras && <small>{errores.obras}</small>}

          <button type="submit">Crear exposición</button>
        </form>

        <div className="gestion-listado">
          <h2>Exposiciones registradas</h2>

          {exposiciones.length === 0 ? (
            <p>No hay exposiciones todavía.</p>
          ) : (
            <ul>
              {exposiciones.map((x) => (
                <li key={x.id}>
                  <h3>{x.titulo}</h3>
                  <p>{x.fecha_inicio} → {x.fecha_fin}</p>
                  {x.descripcion && <p>{x.descripcion}</p>}
                  <p>
                    Obras:{' '}
                    {x.obras?.length
                      ? x.obras.map((o) => o.titulo).join(', ')
                      : 'ninguna'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}