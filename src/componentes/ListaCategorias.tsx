import axios from 'axios'
import React, {useState , 
               useEffect
} from 'react'

export default function ListaCategorias() { 

    const [marcas , setMarcas]
            = useState([])
    useEffect(() => {
        //definir funcion
        //para traer marcas desde
        //el backend
        async function traerMarcas (){
            // traer response desde backend
            const response = await axios.get("http://localhost:3010/marcas")

            setMarcas(response.data)
        }
        //llamar a la funcion
        traerMarcas()
    }, [])     
  return (
    <>
        <h1>ListaCategorias</h1>
        <table>
            <thead>
                <tr>    
                    <th>id</th>
                    <th>nombre</th>
                </tr>
            </thead>
            <tbody>
                {marcas.map((m:any)=> (
                  <tr>
                     <td>{m.id }</td>
                     <td>{m.nombre }</td>
                  </tr>
                )) }
            </tbody>
        </table>
    </>
  )
}
