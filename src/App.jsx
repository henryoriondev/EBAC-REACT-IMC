import { useState } from 'react'
import FormularioIMC from './components/FormularioIMC'
import ResultadoIMC from './components/ResultadoIMC'
import './global.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')

  const alturaEmMetros = Number(altura) / 100
  const pesoNumero = Number(peso)

  const imc =
    alturaEmMetros > 0 && pesoNumero > 0
      ? pesoNumero / (alturaEmMetros * alturaEmMetros)
      : 0

  return (
    <main className="container">
      <h1>Calculadora de IMC</h1>

      <FormularioIMC
        altura={altura}
        peso={peso}
        setAltura={setAltura}
        setPeso={setPeso}
      />

      <ResultadoIMC imc={imc} />
    </main>
  )
}

export default App