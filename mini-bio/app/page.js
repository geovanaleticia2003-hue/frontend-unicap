import styles from './page.module.css'
import MiniBio from '../Componentes/MiniBio'

export default function Home(){
  return(
    <div className = {styles.page}>
      <h1>Bem vindo a minha mini bio</h1>
      <MiniBio/>
    </div>

  )
}