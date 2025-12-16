import { Link } from "react-router-dom";
import './MainMenu.css';

export default function MainMenu() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/bar-chart">Gráfico de Barras</Link>
        </li>
        <li>
          <Link to="/pie-chart">Gráfico de Pastel</Link>
        </li>
        <li>
          <Link to="/line-chart">Gráfico de Líneas</Link>
        </li>
        <li>
          <Link to="/area-chart">Gráfico de Área</Link>
        </li>
        <li>
          <Link to="/radar-chart">Gráfico de Radar</Link>
        </li>
      </ul>
    </nav>
  );
}
