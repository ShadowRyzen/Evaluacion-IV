export function procesarError(error) {
  const status = error.response?.status;
  const data = error.response?.data;

  
  if (!error.response) {
    return { status: null, campos: {}, mensaje: 'No hay conexión con el servidor. Revisa tu internet.' };
  }
 
  if (typeof data === 'string') {
    return { status, campos: {}, mensaje: 'El servidor respondió algo inesperado.' };
  }
  
  if (status === 400) {
    const { detail, ...campos } = data ?? {};
    return {
      status,
      campos,
      mensaje: detail ? 'La solicitud no es válida.' : 'Revisa los campos marcados.',
    };
  }
  if (status === 404) {
    return { status, campos: {}, mensaje: 'No se encontró el registro.' };
  }
  return { status, campos: {}, mensaje: 'Ocurrió un error inesperado.' };
}