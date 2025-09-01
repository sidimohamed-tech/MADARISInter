import { useState } from "react";
import { useOutletContext } from "react-router";

function LivCom() {
  const { LivCom, setLivCom } = useOutletContext();

  return (
    <div>
      <h1>Appro Page</h1>
    </div>
  );
}

export default LivCom;
