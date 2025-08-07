import { useState } from 'react'

export function App() {
  const [Numero1, setNumero1] = useState(0)
  const [Numero2, setNumero2] = useState(0)
  const [resultado, setResultado] = useState(0)

  function Somar(e){
    e.preventDefault()
    setResultado  (Numero1 + Numero2)
  }
  
  return (
    <div>
      <h1>Calculadora</h1>

      <input  type="number" placeholder='Numero 1' onChange={(e) => setNumero1(e.target.valueAsNumber)}/>
      <input  type="number" placeholder='Numero 2' onChange={(e) => setNumero2(e.target.valueAsNumber)}/>
      <button onClick={Somar}>Somar</button>

      <p>O resultado da soma é:{resultado} </p>
    </div>
  )
}