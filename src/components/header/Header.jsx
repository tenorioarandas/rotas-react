import Logo from "../../assets/logo.svg";
import { Link } from "react-router-dom";
import S from "./header.module.scss";

export default function Header() {
  return (
    <header>
      <div className={S.boxLogo}>
        <Link to="/">
          <img src={Logo} alt="Logo de um coração em um quadrado verde" />
        </Link>
        <h2>Médicos & Dentistas</h2>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/voluntario">Seja Voluntário</Link>
      </nav>
    </header>
  );
}
