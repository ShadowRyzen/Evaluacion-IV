import { Routes, Route, NavLink } from 'react-router-dom';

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
        <Route path="/" element={<h1>Obras</h1>} />
        <Route path="/artistas" element={<h1>Artistas</h1>} />
        <Route path="/categorias" element={<h1>Categorías</h1>} />
        <Route path="/exposiciones" element={<h1>Exposiciones</h1>} />
        <Route path="*" element={<p>Página no encontrada.</p>} />
      </Routes>
    </>
  );
}