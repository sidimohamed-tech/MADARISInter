import React from "react";
import { Link } from "react-router";

function Traités() {
  return (
    <div>
      <Link to={"/Appro"} className="home-link-button">
        Appro
      </Link>
      <br />
      <Link to={"/rupture"} className="home-link-button">
        Rupture
      </Link>
      <br />
      <Link to={"/approdepôts"} className="home-link-button">
        Appro Dépôts
      </Link>
    </div>
  );
}

export default Traités;
