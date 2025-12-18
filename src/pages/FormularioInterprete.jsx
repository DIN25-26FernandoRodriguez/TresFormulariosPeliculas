import { useState } from "react";
import peliculas from "../data/peliculas";
import NavAdmin from "../components/NavAdmin";


function FormularioInterprete() {
    const [error, setError] = useState({
        pelicula:"",
        nombre: "",
        fechaNacimiento: "",
        biografia: "",
        imagen: ""
    });

    const [formData, setFormData] = useState({
        pelicula: "",
        nombre: "",
        fechaNacimiento: "",
        biografia: "",
        imagen: ""
    });


    const handleChange = (e) => {
        console.log(formData);

        const { id, type, value, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        const fecha = new Date(formData.fechaNacimiento);

        if(!formData.pelicula){
            newErrors.pelicula = ("Debes escoger una pelicula")
        }
        else if(formData.nombre < 5){
            newErrors.nombre = ("El nombre debe tener al menos 5 caracteres")
        }
        else if(isNaN(fecha.getTime)){
            newErrors.fechaNacimiento = ("La fecha debe ser valida")
        }
        else if(formData.biografia.length < 50){
            newErrors.biografia = ("La biografia debe tener minimo 50 caracteres")
        }
        else if(!formData.imagen.startsWith("http")){
            newErrors.imagen = ("La url debe empezar por http")
        }

        setError(newErrors);

        if(Object.key(newErrors).length === 0) {
        console.log("Formulario valido")
        }
    };

    return (
        <div>
            <NavAdmin></NavAdmin>
        
        <div className="relative flex justify-center items-center min-h-screen bg-[var(--colorNavBar)] p-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
                noValidate
            >
                <div className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
                    Formulario Controlado Interprete
                </div>

                <div className="mb-4">
                    <label
                        htmlFor="pelicula"
                        className="block text-gray-700 font font-semibold mb-2"
                    >
                        Pelicula
                    </label>
                    <select
                        id="pelicula"
                        value={formData.pelicula}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

                    ><option value="">Selecciona una película</option>

                        {peliculas.map((pelicula) => (
                            <option key={pelicula.id} value={pelicula.id}>
                                {pelicula.nombre}
                            </option>
                        ))}</select>
                        <div>
                        {error.pelicula && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.pelicula}</p>}
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="nombre"
                        className="block text-gray-700 font font-semibold mb-2"
                    >
                        Nombre
                    </label>
                    <input
                        id="nombre"
                        type="text"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></input>
                    <div>
                        {error.nombre && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.nombre}</p>}
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="fechaNacimiento"
                        className="block text-gray-700 font font-semibold mb-2"
                    >
                        Fecha de nacimiento
                    </label>
                    <input
                        id="fechaNacimiento"
                        type="date"
                        value={formData.fechaNacimiento}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></input>
                    <div>
                        {error.fechaNacimiento && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.fechaNacimiento}</p>}
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="biografia"
                        className="block text-gray-700 font font-semibold mb-2"
                    >
                        Biografia
                    </label>
                    <textarea
                        id="biografia"
                        value={formData.biografia}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                    <div>
                        {error.biografia && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.biografia}</p>}
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="imagen"
                        className="block text-gray-700 font font-semibold mb-2"
                    >
                        Imangen
                    </label>
                    <input
                        id="imagen"
                        type="url"
                        value={formData.imagen}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></input>
                    <div>
                        {error.imagen && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.imagen}</p>}
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-[var(--colorNavBar)] text-white py-2 px-4 rounded-lg font-semibold hover:bg-amber-950 focus:outline-none focus:ring-4 focus:ring-amber-700 focus:ring-opacity-50 transition duration-150 ease-in-out"
                >
                    Añadir
                </button>
            </form>
        </div>
        </div>
    )
};

export default FormularioInterprete;