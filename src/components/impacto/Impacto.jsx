import S from "./impacto.module.scss";

export default function Impacto() {
  return (
    <section className={S.impacto}>
      <h2>Nosso Impacto</h2>
      <p className={S.impacto__text}>
        Transformando a saúde de nossa comunidade, um paciente de cada vez
      </p>
      <div className={S.impacto__cards}>
        <article className={S.impacto__card}>
          <h3>2,500+</h3>
          <p>Pessoas Atendidas</p>
        </article>
        <article className={S.impacto__card}>
          <h3>150+</h3>
          <p>Profissionais Voluntários</p>
        </article>
        <article className={S.impacto__card}>
          <h3>98%</h3>
          <p>Satisfação dos Pacientes</p>
        </article>
        <article className={S.impacto__card}>
          <h3>5+</h3>
          <p>Anos de Dedicação</p>
        </article>
      </div>
    </section>
  );
}
