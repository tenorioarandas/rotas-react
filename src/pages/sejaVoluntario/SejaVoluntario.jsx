import S from "./sejaVoluntario.module.scss";

export default function sejaVoluntario() {
  return (
    <main>
      <section className={S.voluntario}>
        <h2>Seja Voluntário</h2>
        <p className={S.voluntario__text}>
          Junte-se a nós e faça a diferença na vida de pessoas que precisam
        </p>
        <div className={S.voluntario__cards}>
          <article className={S.voluntario__card}>
            <h3>Impacto Direto</h3>
            <p>Sua dedicação salva vidas e transforma comunidades</p>
          </article>
          <article className={S.voluntario__card}>
            <h3>Crescimento Pessoal</h3>
            <p>Desenvolva habilidades e cresça profissionalmente</p>
          </article>
          <article className={S.voluntario__card}>
            <h3>Comunidade</h3>
            <p>Faça parte de uma rede de profissionais comprometidos</p>
          </article>
        </div>
      </section>
      <section className={S.inscricao}>
        <form className={S.inscricao__form}>
          <h4>Inscrição para Voluntários</h4>
          <p>Dados Pessoais</p>
          <div className={S.inscricao__boxInputs}>
            <div className={S.inscricao__boxInput}>
              <input type="text" placeholder="Seu Nome *" />
              <input type="text" placeholder="Seu Email *" />
            </div>
            <div className={S.inscricao__boxInput}>
              <input
                className={S.tel}
                type="text"
                placeholder="Seu Telefone *"
              />
            </div>
          </div>
          <div className={S.inscricao__menssage}>
            <p>Mensagem Adicional</p>
            <textarea placeholder="Conte-nos porque você quer ser voluntario..." />
          </div>
          <div className={S.inscricao__submit}>
            <p>Entraremos em contato para mais informações</p>
            <input type="submit" />
          </div>
        </form>
      </section>
    </main>
  );
}
