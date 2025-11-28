import { useState } from 'react'
import './Contador.css'
function Contador() {
    const[numero, actualizarNumero]=useState(0);

    const decrementar=()=>{
        actualizarNumero(numero - 1);
    }

    const incrementar=()=>{
        actualizarNumero(numero + 1);
    }
  return (
    <>
      <div className='contador'>
        <button onClick={decrementar}>-</button>
        <p>{numero}</p>
        <button onClick={incrementar}>+</button>
      </div>
    </>
  )
}

export default Contador
