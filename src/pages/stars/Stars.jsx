import styles from './Stars.module.css'
import img from '../../img/espion.jpg'

export default function Stars() {
    return (
        <>
        <section className={`page ${styles.homePage}`}>
            <div className={styles.Inicio}>
                <p>As “burlas úteis” em jogos, como truques, dicas e estratégias, ajudam os jogadores a avançar de forma mais prática e divertida. Elas podem incluir atalhos, formas inteligentes de passar fases difíceis ou descobrir segredos escondidos. Quando usadas de maneira equilibrada, tornam a experiência mais dinâmica e ajudam a aproveitar melhor cada jogo</p>
                
                <img className={styles.imagem} src={img} alt="gato" />
            </div>

            <hr className={styles.linhaH}/>

            <div className={styles.Cards}>
                <h1>Dicas nos Jogos</h1>
            </div>

            <div className={styles.Inicio}>
                <p>No Undertale, uma “malandragem” boa é voltar nos saves pra testar escolhas diferentes e descobrir como cada ação muda os diálogos. Também dá pra farmar itens antes de lutas difíceis e prestar atenção nos padrões — depois que você entende, fica muito mais fácil desviar. <br /> <br />Em Yandere Simulator, usar o ambiente é tudo: fechar portas, atrair NPCs pra lugares isolados e trocar de roupa pra não levantar suspeita ajuda demais. Outra coisa é sempre observar a rotina dos personagens pra agir no momento certo. <br /> <br />No Silent Hill, dá pra “burlar” evitando inimigos sempre que possível e decorando o mapa. Muitos jogadores também usam o som e a câmera a favor pra prever perigos antes de aparecerem. <br /><br />E um bônus: em jogos indie no geral, explorar tudo e testar coisas “nada a ver” muitas vezes revela segredos escondidos — tipo caminhos alternativos ou interações que o jogo não deixa tão óbvio</p>
            </div>

        </section>
        </>
    )
}