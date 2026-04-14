import styles from './Contato.module.css'
import img from '../../img/Estrela.jpg'
import Cadastro from '../../components/Formulario/Formulario'

export default function Contato() {
    return (
        <>
        <section className={`page ${styles.homePage}`}>
            <div className={styles.Inicio}>
                <p>Um site sobre jogos indie reúne recomendações, análises, novidades e até produtos relacionados a esses games. É um espaço pra descobrir jogos criativos e itens únicos inspirados nesse universo</p>
                
                <img className={styles.imagem} src={img} alt="gato" />
            </div>

            <hr className={styles.linhaH}/>

            <div className={styles.Titulo}>
                <h1>Jogos em tendencias</h1>
            </div>

            <div>
                <Cadastro/>
            </div>

        </section>
        </>
    )
}