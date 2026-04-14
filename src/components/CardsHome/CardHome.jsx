import './CardHome.css'


function CardHome({ imagem, titulo, onsale, genero, preco }) {


 const statusTexto = onsale ? 'Em promoção' : 'Sem promoção'


  return (
    <section className="autor-card">
      <img src={imagem} alt={`Imagem de ${titulo}`} className="autor-imagem" />
      <h1>{titulo}</h1>
      <p>{genero}</p>
      <p>{`R$: ${preco}`}</p>
      <small>{statusTexto}</small>
    </section>
  )
}

export default CardHome


