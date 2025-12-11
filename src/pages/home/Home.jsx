import S from "./home.module.scss";
import Saude from "../../assets/saude.png";
import Medico from "../../assets/medico.png";
import { Link } from "react-router-dom";
import Missao from "../../components/missao/Missao";
import Impacto from "../../components/impacto/Impacto";

export default function Home() {
  return (
    <main>
      <section className={S.hero}>
        <div className={S.content}>
          <div>
            <img src={Saude} alt="Imagem informativa de saúde para todos" />
          </div>
          <h1>Saúde e cuidado sem barreiras</h1>
          <p className={S.text}>
            Um projeto dedicado a oferecer atendimento médico e odontológico
            gratuito para pessoas que mais precisam na nossa comunidade.
          </p>
          <div className={S.boxButton}>
            <Link to="/">Seja Voluntário</Link>
            <a href="">Como ajudar</a>
          </div>
        </div>
        <div>
          <img className={S.imgMedico} src={Medico} alt="Imagem de um Médico" />
        </div>
      </section>
      <Missao />
      <Impacto />
    </main>
  );
}
