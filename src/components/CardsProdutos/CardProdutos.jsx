import './CardProdutos.css'


function CardProdutos({ imagem, titulo, onsale, preco, genero }) {


 const statusTexto = onsale ? 'Em promoção' : 'Sem promoção'


  return (
    <section className="autor-card">
      <img src={imagem} alt={`Imagem de ${titulo}`} className="autor-imagem" />
      <h1>{titulo}</h1>
      <h3>{genero}</h3>
      <p>{`R$: ${preco}`}</p>
      <small>{statusTexto}</small>
    </section>
  )
}

export default CardProdutos