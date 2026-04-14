import './Tabs.css'
import { useState } from 'react'


function Tabs() {
    const [abaAtual, setAbaAtual] = useState("Missão");


  return (
    <div className="tabs-card">


      <div className="tabs-header">
        <button
        className={abaAtual === "Missão" ? "tab-button active" : "tab-button"}
        onClick={() => setAbaAtual("Missão")}
        >
          Missão
        </button>
        <button
        className={abaAtual === "visão" ? "tab-button active" : "tab-button"}
        onClick={() => setAbaAtual("visão")}
        >
          Visão 
        </button>
        <button
        className={abaAtual === "valores" ? "tab-button active" : "tab-button"}
        onClick={() => setAbaAtual("valores")}
        >
          Valores
        </button>
      </div>
        <div className="tabs">
        {abaAtual === 'Missão' && (
          <div className="conteudo">
            <p>Nossa missão é valorizar os jogos indie e dar visibilidade aos desenvolvedores independentes, destacando sua criatividade, originalidade e dedicação. Buscamos conectar pessoas que gostam de explorar experiências diferentes, oferecendo conteúdos, recomendações e produtos que incentivem esse universo. Queremos criar um espaço acessível e inspirador para todos que apreciam games fora do padrão</p>
          </div>
        )}
        {abaAtual === 'visão' && (
          <div className="conteudo">
            <p> Nossa visão é nos tornar uma referência no universo dos jogos indie, sendo um espaço reconhecido por destacar criatividade, inovação e novos talentos. Queremos expandir cada vez mais a comunidade, conectando jogadores e desenvolvedores, e contribuindo para o crescimento e valorização desse cenário</p>
          </div>
        )}
        {abaAtual=== 'valores' && (
          <div className="conteudo">
            <p>Nossos valores são baseados na criatividade, valorização dos desenvolvedores independentes e respeito à diversidade de ideias. Buscamos incentivar a inovação, apoiar a comunidade gamer e oferecer um ambiente acessível, acolhedor e inspirador para todos que gostam de jogos indie</p>
          </div>
        )}
     </div>
    </div>
  );
};


export default Tabs
