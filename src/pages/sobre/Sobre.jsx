import styles from './Sobre.module.css'
import img from '../../img/Cinnamoroll.jpg'
import Tabs from '../../components/Tabs/Tabs'

export default function Sobre() {
    return (
        <>
            <div className={styles.Inicio}>
                <p>Nosso site reúne jogos indie, novidades e produtos em um só lugar, destacando criatividade e experiências diferentes</p>
                        
                <img className={styles.imagem} src={img} alt="Cinnamoroll" />
            </div>
        
            <hr className={styles.linhaH}/>

            <div className={styles.Tabs}>
                <Tabs/>
            </div>
        </>
    )
}