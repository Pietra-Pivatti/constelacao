import styles from './Home.module.css'
import img from '../../img/gato.jpg'


export default function Home() {
    return (
        <>
        <section className={`page ${styles.homePage}`}>
            <div className='Inicio'>
                <p>Um site sobre jogos indie reúne recomendações, análises, novidades e até produtos relacionados a esses games. É um espaço pra descobrir jogos criativos e itens únicos inspirados nesse universo</p>
                
                <img src={img} alt="gato" />
            </div>
        </section>
        </>
    )
}