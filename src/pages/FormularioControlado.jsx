import { useState } from "react";
import NavAdmin from "../components/NavAdmin";

function FormularioControlado(){
    const [error, setError] = useState({
        nombre: "",
        director: "",
        clasificacion: "",
        nota: "",
        cartelera: ""
    });
    
    const [formData, setFormData] = useState({
        nombre: "",
        director: "",
        clasificacion: "",
        recaudacion: "",
        nota: "",
        cartelera: ""
    });

    const handleChange = (e) => {
        console.log(formData);

        const {id, type, value, checked} = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: type === "checkbox" ? checked : value,
        }));
    };

        const handleSubmit = (e) => {
            e.preventDefault();

            const newErrors={};

            if(formData.nombre.length < 5) {
                newErrors.nombre = ("El nombre de la pelicula debe tener al menos 5 caracteres")
            }
            else if(formData.director.length < 5) {
                newErrors.director = ("El nombre del director debe tener al menos 5 caracteres")
            }
            else if(formData.nota < 0 || formData.nota > 10){
                newErrors.nota = ("La nota debe ser de 0 a 10")
            } 
            else if(!formData.cartelera.startsWith("http")){
                newErrors.cartelera = ("La url debe empezar por http")
            }
            else if(formData.clasificacion === null){
                newErrors.clasificacion = ("La clasificacion es obligatoria")
            }
            setError(newErrors)

            if (Object.keys(newErrors).length === 0) {
            console.log("Formulario válido");
            }
        };

        return(
            <div>
            <NavAdmin></NavAdmin>
            <div className="relative flex justify-center items-center min-h-screen bg-[var(--colorNavBar)] p-4">
                
                <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
                noValidate
                >
                    <div className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
                        Formulario Controlado
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="nombre"
                            className="block text-gray-700 font font-semibold mb-2"
                            >
                            Nombre de la película  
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
                            htmlFor="director"
                            className="block text-gray-700 font font-semibold mb-2"
                        >
                        Director
                        </label>
                        <input
                            id="director"
                            type="text"
                            value={formData.director}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></input>
                            <div>
                        {error.director && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.director}</p>}
                    </div>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="clasificacion"
                            className="block text-gray-700 font font-semibold mb-2"
                            >
                            Clasificacion
                            </label>
                            <input
                                id="clasificacion"
                                type="text"
                                value={formData.clasificacion}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></input>
                                <div>
                        {error.clasificacion && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.clasificacion}</p>}
                    </div>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="recaudacion"
                            className="block text-gray-700 font font-semibold mb-2"
                            >
                                Recaudacion
                            </label>
                            <input
                                id="recaudacion"
                                type="text"
                                value={formData.recaudacion}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></input>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="nota"
                            className="block text-gray-700 font font-semibold mb-2"
                            >
                                Nota
                            </label>
                            <input
                                id="nota"
                                type="number"
                                value={formData.nota}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></input>
                                <div>
                        {error.nota && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.nota}</p>}
                    </div>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="cartelera"
                            className="block text-gray-700 font font-semibold mb-2"
                            >
                                Cartelera
                            </label>
                            <input
                                id="cartelera"
                                type="url"
                                value={formData.cartelera}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></input>
                                <div>
                        {error.cartelera && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error.cartelera}</p>}
                    </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-[var(--colorNavBar)] text-white py-2 px-4 rounded-lg font-semibold hover:bg-amber-950 focus:outline-none focus:ring-4 focus:ring-amber-700 focus:ring-opacity-50 transition duration-150 ease-in-out"
                    >
                        Guardar
                    </button>
                    
                </form>
            </div>
            </div>
        )

    };



export default FormularioControlado;