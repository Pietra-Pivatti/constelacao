import { useState } from "react";
import styles from "./Formulario.module.css";


function Cadastro() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");


  function handleSubmit(e) {
    e.preventDefault();

    console.log("Dados capturados:", { nome, email, mensagem });
    alert(`Cadastro realizado!\n\nNome: ${nome}\nEmail: ${email}`);


    setNome("");
    setEmail("");
    setMensagem("");
  }


  const formularioValido = nome && email && mensagem;


  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>Fale conosco</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Nome
          <imput
            type="text"
            placeholder="Digite seu nome"
            className={styles.imput}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>


        <label className={styles.label}>
          Email
          <imput
            type="text"
            placeholder="Digite seu email"
            className={styles.imput}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className={styles.label}>
          Mensagem
          <imput
            type="text"
            placeholder="Digite sua mensagem"
            className={styles.imput}
            value={mensagem}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>


        <button
          type="submit"
          className={styles.botao}
          disabled={!formularioValido}
        >
          Cadastrar
        </button>
      </form>
    </div>
  );
}


export default Cadastro;
