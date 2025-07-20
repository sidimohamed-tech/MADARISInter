import { Link } from "react-router";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to MadarisInter</h1>
      <p>
        Your ultimate solution for managing product inventory and approvals.
      </p>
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
