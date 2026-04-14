import styles from './Home.module.css'
import img from '../../img/gato.jpg'
import CardHome from "../../components/CardsHome/CardHome";

import MouthWashing from "../../img/mouthwashing.jpg";
import miSide from "../../img/miSide.jpg";
import KillerFrequency from "../../img/KillerFrequency.jpg";
import ResidentEvil from "../../img/ResidentEvil.jpg";
import SilentHill from "../../img/SilentHill.jpg";


export default function Home() {
    return (
        <>
        <section className={`page ${styles.homePage}`}>
            <div className={styles.Inicio}>
                <p>Um site sobre jogos indie reúne recomendações, análises, novidades e até produtos relacionados a esses games. É um espaço pra descobrir jogos criativos e itens únicos inspirados nesse universo</p>
                
                <img className={styles.imagem} src={img} alt="gato" />
            </div>

            <hr className={styles.linhaH}/>

            <div className={styles.Cards}>
                <h1>Jogos em tendencias</h1>
            </div>

            <div className={styles.organizacao}>
                <CardHome
                    imagem={MouthWashing}
                    titulo="MouthWashing"
                    genero="Terror"
                    preco={79.27}
                    onsale={false}
                /> 

                <CardHome
                    imagem={miSide}
                    titulo="MiSide"
                    genero="Terror"
                    preco={50.47}
                    onsale={true}
                /> 

                <CardHome
                    imagem={KillerFrequency}
                    titulo="Killer Frequency"
                    genero="Terror"
                    preco={79.27}
                    onsale={false}
                /> 

                <CardHome
                    imagem={ResidentEvil}
                    titulo="Resident Evil"
                    genero="Terror"
                    preco={90.89}
                    onsale={false}
                /> 

                <CardHome
                    imagem={SilentHill}
                    titulo="Silent Hill"
                    genero="Terror"
                    preco={100.78}
                    onsale={false}
                />                 
            </div>

        </section>
        </>
    )
}