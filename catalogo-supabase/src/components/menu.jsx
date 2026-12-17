import { NavLink } from "react-router-dom";
export default function Menu() {
  return <nav>
    <NavLink to="/" end>Início</NavLink>{" | "}
    <NavLink to="/products">Produtos</NavLink>{" | "}
    <NavLink to="/clients">Clientes</NavLink>{" | "}
    <NavLink to="/about">Sobre</NavLink>
  </nav>;
}
