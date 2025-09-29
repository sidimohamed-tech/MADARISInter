import { Link } from "react-router";
import "./Home.css";
function Home() {
  return (
    <div className="home-container">
      <div className="wave-container">
        <h1 className="wave-text">
          <span>M</span>
          <span>A</span>
          <span>D</span>
          <span>A</span>
          <span>R</span>
          <span>I</span>
          <span>S</span>
        </h1>
      </div>

      <div className="home-links">
        <Link to={"/affichage"} className="home-link-button">
          Stock1
        </Link>

        <br />
        <Link to="/Stock0Page" className="home-link-button">
          Stock0
        </Link>
        <br />
        <Link to="/product-add" className="home-link-button">
          Images
        </Link>
        <br />
        <Link to="/lecteur-bankily" className="home-link-button">
          Lecteur Bankily
        </Link>
        <Link to="/remove-bg" className="home-link-button">
          Remove BG
        </Link>
        <br />
        <Link
          to="/alertes"
          className="home-link-button"
          style={{ color: "#d32f2f", fontWeight: "bold" }}
        >
          Alertes Stock Faible
        </Link>
      </div>
    </div>
  );
}

export default Home;
