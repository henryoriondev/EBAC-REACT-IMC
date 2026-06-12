import styles from './style.module.css'

const FormularioIMC = ({ altura, peso, setAltura, setPeso }) => {
  return (
    <form className={styles.formulario}>
      <label>
        Altura em cm
        <input
          type="number"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          placeholder="Ex: 175"
        />
      </label>

      <label>
        Peso em kg
        <input
          type="number"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          placeholder="Ex: 70"
        />
      </label>
    </form>
  )
}

export default FormularioIMC