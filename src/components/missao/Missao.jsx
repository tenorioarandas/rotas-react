import S from "./missao.module.scss";

export default function Missao() {
  return (
    <section className={S.missao}>
      <h2>Nossa Missão</h2>
      <p className={S.missao__text}>
        Transformar vidas através do acesso universal a saúde de qualidade
      </p>
      <div className={S.missao__cards}>
        <article className={S.missao__card}>
          <h3>Acesso Equitativo</h3>
          <p>
            Garantir que todos tenham acesso a cuidados de saúde de qualidade,
            independentemente de sua condição financeira.
          </p>
        </article>
        <article className={S.missao__card}>
          <h3>Comunidade Forte</h3>
          <p>
            Construir uma rede de profissionais de saúde dedicados a servir com
            compaixão e profissionalismo.
          </p>
        </article>
        <article className={S.missao__card}>
          <h3>Bem-estar Total</h3>
          <p>
            Oferecer atendimento integral em medicina geral e odontologia para
            melhorar a qualidade de vida.
          </p>
        </article>
      </div>
    </section>
  );
}
