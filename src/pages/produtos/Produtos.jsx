import styles from './Produtos.module.css'
import img from '../../img/espada.jpg'
import CardProdutos from '../../components/CardsProdutos/CardProdutos'

import img1 from '../../img/bonecamita.jpg'
import img2 from '../../img/bonecomou.jpg'
import img3 from '../../img/undertale.jpg'
import img4 from '../../img/silenthillboneco.jpg'
import img5 from '../../img/cosplay.jpg'


export default function Produtos() {
    return (
        <>
                    <div className={styles.Inicio}>
                        <p>Produtos de jogos indie incluem itens criativos como camisetas, pôsteres e colecionáveis, permitindo que fãs apoiem e representem seus games favoritos</p>
                                
                        <img className={styles.imagem} src={img} alt="estapada" />
                    </div>
                
                    <hr className={styles.linhaH}/>


            <div className={styles.Cards}>
                <h1>Produtos</h1>
            </div>

                <div className={styles.organizacao}>
                <CardProdutos
                    imagem={img1}
                    titulo="Boneca da Mita"
                    genero="A boneca da Mita de MiSide é perfeita para fãs que querem levar um pedacinho do jogo para o mundo real. Com um design fiel à personagem, ela traz detalhes marcantes, desde as roupas até a expressão única que transmite toda a personalidade da Mita. Ideal para colecionar ou decorar, é um item que combina estilo, criatividade e o charme do universo indie"
                    preco={500.80}
                    onsale={true}
                /> 

                <CardProdutos
                    imagem={img2}
                    titulo="Boneca do Curly"
                    genero="O boneco do Curly de MouthWashing é um item perfeito para quem curte personagens marcantes e estilos únicos dos jogos indie. Com um visual detalhado e cheio de personalidade, ele captura o jeito icônico do Curly, trazendo à vida seu design diferenciado. Ideal para colecionadores ou para dar um toque criativo na decoração"
                    preco={150.90}
                    onsale={false}
                /> 

                <CardProdutos
                    imagem={img3}
                    titulo="Colar de UnderTale"
                    genero="O colar de Undertale é um acessório perfeito para fãs do jogo que querem levar esse universo no dia a dia. Inspirado nos símbolos e na estética marcante do game, ele combina simplicidade com significado, representando temas como escolha, amizade e determinação. Ideal para usar ou presentear, é um item discreto, mas cheio de personalidade"
                    preco={15.23}
                    onsale={false}
                /> 

                <CardProdutos
                    imagem={img4}
                    titulo="Boneco de Silent Hill"
                    genero="O boneco do Triângulo de Silent Hill é perfeito para fãs de terror que curtem itens marcantes. Inspirado no icônico Pyramid Head, ele traz um visual detalhado e sombrio, com seu capacete em forma de pirâmide e presença assustadora. Ideal para colecionadores ou para dar um toque misterioso na decoração"
                    preco={450.27}
                    onsale={true}
                /> 

                <CardProdutos
                    imagem={img5}
                    titulo="Cosplay de Ayano"
                    genero="O cosplay da Ayano Aishi é ideal para fãs que querem incorporar o visual icônico da personagem. Com uniforme escolar fiel ao estilo do jogo e detalhes que destacam sua aparência simples, mas marcante, o conjunto permite recriar perfeitamente a estética de Yandere Simulator. Perfeito para eventos, fotos ou para quem quer entrar de vez no universo do game"
                    preco={300.50}
                    onsale={true}
                /> 
                
                </div>
        </>
    )
}