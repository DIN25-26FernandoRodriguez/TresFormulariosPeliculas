import NavAdmin from "../components/NavAdmin";



// Panel de administración en construcción
function Admin(){
    
    return(


        <>

        <button>
          <a href="/inicio" className="text-black-500 hover:underline mb-4 inline-bloc bg-[var(--colorNavBar)] p-2 rounded-2xl ">Volver al inicio</a>
        </button>

        

        <div className="flex flex-col items-center justify-center p-6">
            <NavAdmin></NavAdmin>
        </div>
        </>
    )
}

export default Admin;