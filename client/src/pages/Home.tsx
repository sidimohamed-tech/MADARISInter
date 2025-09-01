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
          en cours
        </Link>
        <br />

        <Link to="/LivCom" className="home-link-button">
          Go to LC
        </Link>
        <br />
        <Link to="/Traités" className="home-link-button">
          Go to Traités
        </Link>
        <br />
      </div>
    </div>
  );
}

export default Home;
