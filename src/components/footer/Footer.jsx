import Logo from "../../assets/logo.svg";
import S from "./footer.module.scss";
import { Link } from "react-router-dom";
import Mail from "../../assets/mail.svg";
import Tel from "../../assets/tel.svg";
import Local from "../../assets/local.svg";

export default function Footer() {
  return (
    <footer className={S.footer}>
      <div className={S.footer__content}>
        <div className={S.footer__list}>
          <div className={S.footer__logo}>
            <Link to="/">
              <img src={Logo} alt="Logo de um coração em um quadrado verde" />
            </Link>
            <h4>Médicos & Dentistas</h4>
          </div>
          <p className={S.footer__text}>
            Saúde e cuidado sem barreiras para toda comunidade.
          </p>
        </div>
        <div className={S.footer__list}>
          <h4>Contato</h4>
          <div className={S.footer__contact}>
            <img src={Mail} alt="" />
            <p>contato@medico-dentista.org</p>
          </div>
          <div className={S.footer__contact}>
            <img src={Tel} alt="" />
            <p>(11) 3000-0000</p>
          </div>
          <div className={S.footer__contact}>
            <img src={Local} alt="" />
            <p>São Paulo, Brasil</p>
          </div>
        </div>
        <div className={S.footer__list}>
          <h4>Redes Sociais</h4>
          <a href="">Facebook</a>
          <a href="">Instagram</a>
          <a href="">LinkedIn</a>
        </div>
      </div>
      <p className={S.footer__credits}>
        © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos
        reservados.
      </p>
    </footer>
  );
}
