import "./App.css";
import { Outlet } from "react-router";
import Appro from "./pages/LivCom";
import Affichage from "./pages/Affichage";
import { useState } from "react";

function App() {
  const [LivCom, setLivCom] = useState([]);
  const [lp, setLp] = useState([]);
  const [approList, setApproList] = useState([]);
  const [traitesList, setTraitesList] = useState([]);
  const [ruptureList, setRuptureList] = useState([]);
  const [approDepotsList, setApproDepotsList] = useState([]);

  return (
    <div>
      <Outlet
        context={{
          LivCom,
          setLivCom,
          lp,
          setLp,
          approList,
          setApproList,
          traitesList,
          setTraitesList,
          ruptureList,
          setRuptureList,
          approDepotsList,
          setApproDepotsList,
        }}
      />
    </div>
  );
}

export default App;
