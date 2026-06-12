import styles from './style.module.css'

const classificarIMC = (imc) => {
  if (imc === 0) return 'Informe altura e peso'
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso normal'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade grau I'
  if (imc < 40) return 'Obesidade grau II'
  return 'Obesidade grau III'
}

const ResultadoIMC = ({ imc }) => {
  const classificacao = classificarIMC(imc)

  return (
    <table className={styles.tabela}>
      <thead>
        <tr>
          <th>IMC</th>
          <th>Classificação</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>{imc > 0 ? imc.toFixed(2) : '-'}</td>
          <td>{classificacao}</td>
        </tr>
      </tbody>
    </table>
  )
}

export default ResultadoIMC