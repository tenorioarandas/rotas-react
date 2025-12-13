import Logo from "../../assets/logo.svg";
import { Link } from "react-router-dom";
import S from "./header.module.scss";

export default function Header() {
  return (
    <header className={S.header}>
      <div className={S.header__boxLogo}>
        <Link to="/">
          <img src={Logo} alt="Logo de um coração em um quadrado verde" />
        </Link>
        <h2>Médicos & Dentistas</h2>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/voluntario">Seja Voluntário</Link>
      </nav>
      <button className={S.header__bars} to="/">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </header>
  );
}
