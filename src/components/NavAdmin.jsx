import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useState } from "react";



function NavAdmin(){
    const [open, setOpen] = useState(false);
    return(


        <header className="flex-1 justify-center  bg-[#8c9e8d] rounded-3xl p-4 shadow-md">

        <nav className="hidden md:flex gap-8 text-lg flex-1 justify-center" aria-label="Panel de administración">
            <Link to="/formularioControlado" className="hover:underline">Añadir Película(Controlado)</Link>
            <Link to="/formularioNoControlado" className="hover:underline">Añadir Película( No Controlado)</Link>
            <Link to="/formularioInterprete" className="hover:underline">Añadir Interprete(Controlado)</Link>
        </nav>
        </header>

    )
}

export default NavAdmin;