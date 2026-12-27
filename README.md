# Galería de Arte — Taller API de Artistas

Aplicación web SPA hecha con React y Vite que consume la API REST pública de Artistas
(https://artistas.pythonanywhere.com/api/). Proyecto del ramo Programación Front End
(TI3031), INACAP sede Arica.

Permite ver una galería de obras de arte, filtrarlas, comentarlas y administrar obras,
artistas, categorías y exposiciones.

## Índice

1. [Tecnologías](#tecnologías)
2. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
3. [Funcionalidades](#funcionalidades)
4. [Rutas](#rutas)
5. [Estructura del proyecto](#estructura-del-proyecto)
6. [Manejo de errores](#manejo-de-errores)
7. [Decisiones importantes](#decisiones-importantes)
8. [Uso de inteligencia artificial](#uso-de-inteligencia-artificial)
9. [Autor](#autor)

## Tecnologías

- React (con Vite)
- React Router (rutas y rutas dinámicas)
- Axios (peticiones GET, POST, PATCH y DELETE)
- ESLint
- CSS simple en un solo archivo

## Cómo ejecutar el proyecto


npm install
npm run dev

Luego abrir la dirección que muestra la terminal (normalmente http://localhost:5173/).

Otros comandos:


npm run lint     # revisa el código con ESLint
npm run build    # genera la versión de producción

## Funcionalidades

| Área | Qué permite |
|---|---|
| Galería de obras | Lista las obras con imagen, artista y categoría. Si no hay categoría muestra "Sin categoría" |
| Filtros | Por artista, por categoría o ambos a la vez (`?artista=` y `?categoria=`) |
| Detalle de obra | Muestra los datos de la obra y sus comentarios |
| Comentarios | Crear (con validación) y eliminar (con confirmación) |
| Obras | Crear con imagen usando FormData, editar con PATCH y eliminar con confirmación |
| Artistas | Listar, ver perfil con sus obras, crear (valida el correo), editar y eliminar. Al eliminar avisa que se borran también sus obras y comentarios |
| Categorías | Listar y crear |
| Exposiciones | Listar y crear eligiendo varias obras. Valida en el front que la fecha de término no sea anterior a la de inicio, porque la API no lo hace |

## Rutas

| Ruta | Página |
|---|---|
| `/` | Galería de obras |
| `/obras/nueva` | Formulario de nueva obra |
| `/obras/:id` | Detalle de una obra |
| `/obras/:id/editar` | Editar una obra |
| `/artistas` | Lista de artistas |
| `/artistas/nuevo` | Formulario de nuevo artista |
| `/artistas/:id` | Perfil de un artista |
| `/artistas/:id/editar` | Editar un artista |
| `/categorias` | Categorías |
| `/exposiciones` | Exposiciones |

## Estructura del proyecto


src/
  api.js              instancia de Axios con la URL base de la API
  utils/errores.js    función procesarError para manejar errores de la API
  pages/              una página por cada pantalla
  css/index.css       estilos de toda la aplicación
  App.jsx             definición de rutas y navegación
  main.jsx            punto de entrada


## Manejo de errores

Todas las peticiones usan `try / catch`. La función `procesarError`
(`src/utils/errores.js`) revisa `error.response?.status` y `error.response?.data` y devuelve:

- `campos`: los errores 400 de cada campo, que se muestran bajo su input.
- `mensaje`: un texto claro para el usuario.

Casos que cubre:

- Sin conexión o CORS (no existe `error.response`).
- Error 400 de validación.
- Error 404 (el registro ya no existe).
- Respuestas HTML de Django cuando la ruta no existe.

Se usa el operador `?.` para que la app no se rompa cuando `error.response` no existe.

## Decisiones importantes

- **FormData para las imágenes:** la imagen es un archivo, así que se envía como
  `multipart/form-data`. No se escribe el header `Content-Type` a mano; Axios lo agrega solo.
- **PATCH con JSON si no se cambia la imagen,** y con FormData si se sube una nueva.
- **Eliminar con confirmación:** se pide confirmar con `confirm()` antes de cada DELETE.
- **Validaciones en el front:** campos obligatorios, formato de correo y fechas, antes de
  llamar a la API.

## Uso de inteligencia artificial

Herramienta utilizada: **Claude** 

### Cómo trabajé

Le pedí a Claude que me guiara paso a paso y que me ayudara a revisar los errores comunes
que cometía al escribir el código. Claude propuso el código de cada parte y explicó qué
hacía; yo lo escribí en el proyecto, lo probé en el navegador contra la API real, corregí
los errores que aparecieron y fui haciendo un commit por cada cambio.

Yo decidí construir el proyecto parte por parte, trabajar solo y llevar el orden de los
pasos y el plan de días.

### Lo que hice yo

- Crear el proyecto con Vite (eligiendo ESLint como linter), instalar axios y
  react-router-dom en commits separados y configurar el repositorio en GitHub.
- Decidir trabajar solo y construir el proyecto parte por parte, con un commit por cada
  cambio, y armar el plan de trabajo por días cuando me atrasé.
- Escribir cada archivo en el proyecto, probarlo en el navegador contra la API real y
  corregir los errores que aparecían antes de commitear.
- Revisar los datos reales de la API en el navegador (por ejemplo, que `categoria` viene
  `null` en algunas obras) antes de programar cada pantalla.
- Probar cada funcionalidad con la pestaña Network abierta (códigos 200, 201, 204, 400 y 404).
- Detectar y corregir mis propios errores de código y de Git (ver tabla de errores).
- Organizar el CSS en la carpeta `src/css/`, pedir estilos más simples y llamativos, y
  ajustarlos.
- Ejecutar `npm run lint` y `npm run build` antes de la entrega, sin advertencias ni errores.

### Qué sugirió la IA y dónde se usó

| Parte del proyecto | Qué sugirió la IA | Qué hice yo | Cómo lo verifiqué |
|---|---|---|---|
| `src/utils/errores.js` | La función `procesarError`, que usa `error.response?.status` y `error.response?.data` para separar errores de red, 400 y 404 | La escribí en el proyecto y la usé en todos los `catch` | Probé con el WiFi apagado y con datos inválidos, y vi que los mensajes salieran bajo cada campo |
| `src/pages/Galeria.jsx` | Cargar obras con `useEffect` y filtrar con `params` de Axios, usando `?.` y `??` para datos vacíos | Armé los filtros paso a paso y corregí la función de eliminar, que había quedado dentro del `return` | Revisé en Network que la URL fuera `/obras/?artista=ID&categoria=ID` y probé una obra sin categoría |
| `src/pages/ObraDetalle.jsx` | `useParams`, comentarios con validación y eliminar con `confirm()` | Corregí el botón de eliminar, que había quedado fuera de la lista de comentarios | Comenté con campos vacíos y válidos, y borré solo comentarios míos (DELETE 204) |
| `src/pages/ObraForm.jsx` | `FormData` para la imagen, y un solo formulario para crear (POST) y editar (PATCH) | Lo armé en commits separados y probé crear y editar | Vi en Network el POST 201 como `multipart/form-data` y el PATCH que cambió solo el título |
| `src/pages/Artistas.jsx`, `ArtistaPerfil.jsx`, `ArtistaForm.jsx` | CRUD de artistas, validación de correo y aviso de borrado en cascada | Devolví a `src/pages/` dos archivos que se habían movido sin querer | Probé un correo inválido y borré solo un artista de prueba creado por mí |
| `src/pages/Exposiciones.jsx` | Validar fechas en el front y enviar las obras como arreglo de ids | Probé la creación y el manejo de errores | Probé fechas invertidas y una exposición válida (201 en Network) |
| `src/css/index.css` | Una base de estilos simple | Pedí que fuera más simple y llamativo, y ajusté los colores | Revisé cómo se veía en el navegador |

### Errores que cometí y cómo los corregí

| Error | Cómo se corrigió |
|---|---|
| Hice commits en la carpeta equivocada (había un repositorio en mi carpeta de usuario) | Entré a `galeria-artistas` y reviso con `git rev-parse --show-toplevel` antes de commitear |
| `git push` sin repositorio remoto | Mismo problema: estaba en la carpeta equivocada |
| Archivo llamado `galeria.jsx` en minúscula | Lo renombré a `Galeria.jsx`, porque en Linux el import fallaría |
| El botón de eliminar quedó fuera de la lista de comentarios (`c is not defined`) | Lo moví dentro del `.map()` |
| La función `eliminarObra` quedó dentro del `return` | La moví arriba del `return` |
| El import del CSS apuntaba a `./index.css` | Lo cambié a `./css/index.css` |
| Dos archivos se movieron a `src/` sin querer | Los devolví a `src/pages/` |
| Escribí `npm run server` | El comando correcto era `npm run dev` |

## Autor

Francisco Castillo — INACAP sede Arica.