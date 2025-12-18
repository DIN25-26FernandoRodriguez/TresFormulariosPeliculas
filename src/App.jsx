import { Routes } from "react-router-dom"
import { Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Contenedor from "./components/Contenedor.jsx"
import Interprete from "./pages/Interprete.jsx"
import Pelicula from "./pages/Peliculas.jsx"
import Formulario from "./pages/Formulario.jsx"
import Inicio from "./pages/Inicio";
import Admin from "./pages/Admin";
import DetallePelicula from "./pages/DetallePelicula.jsx"
import DetalleInterprete from "./pages/DetalleInterprete.jsx"
import ValidacionDoble from "./pages/ValidacionDoble.jsx"
import FormularioControlado from "./pages/FormularioControlado.jsx"
import FormularioInterprete from "./pages/FormularioInterprete.jsx"
import FormularioNoControlado from "./pages/FormularioNoControlado.jsx"

function App() {
  return (
    <>

      <Navbar></Navbar>

      <Contenedor>
        <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/interpretes" element={<Interprete />} />
        <Route path="/interpretes/:id" element={<DetalleInterprete />} />
        <Route path="/peliculas" element={<Pelicula />} />
        <Route path="/peliculas/:id" element={<DetallePelicula />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/formularios" element={<Formulario/>} />
        <Route path="/validaciondoble" element={<ValidacionDoble/>} />
        <Route path="/formularioControlado" element={<FormularioControlado/>}/>
        <Route path="/formularioNoControlado" element={<FormularioNoControlado/>}/>
        <Route path="/formularioInterprete" element={<FormularioInterprete/>}/>
        </Routes>
      </Contenedor>

    </>
  )
}

export default App
