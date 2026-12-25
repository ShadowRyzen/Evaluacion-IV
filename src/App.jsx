import { Routes, Route, NavLink } from 'react-router-dom';
import Galeria from './pages/Galeria.jsx';
import ObraDetalle from './pages/ObraDetalle.jsx';
import ObraForm from './pages/ObraForm.jsx';
import Artistas from './pages/Artistas.jsx';
import ArtistaPerfil from './pages/ArtistaPerfil.jsx';
import ArtistaForm from './pages/ArtistaForm.jsx';
import Categorias from './pages/Categorias.jsx';
import Exposiciones from './pages/Exposiciones.jsx';

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Obras</NavLink>{' '}
        <NavLink to="/artistas">Artistas</NavLink>{' '}
        <NavLink to="/categorias">Categorías</NavLink>{' '}
        <NavLink to="/exposiciones">Exposiciones</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Galeria />} />
        <Route path="/obras/nueva" element={<ObraForm />} />
        <Route path="/obras/:id" element={<ObraDetalle />} />
        <Route path="/obras/:id/editar" element={<ObraForm />} />
        <Route path="/artistas" element={<Artistas />} />
        <Route path="/artistas/nuevo" element={<ArtistaForm />} />
        <Route path="/artistas/:id" element={<ArtistaPerfil />} />
        <Route path="/artistas/:id/editar" element={<ArtistaForm />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/exposiciones" element={<Exposiciones />} />
        <Route path="*" element={<p>Página no encontrada.</p>} />
      </Routes>
    </>
  );
}