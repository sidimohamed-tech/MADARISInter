import React from "react";
import { Link } from "react-router-dom";
import { useOutletContext } from "react-router";

function Rupture() {
  const { ruptureList, setRuptureList } = useOutletContext();

  return (
    <div>
      <h1>Rupture List</h1>
      <ul>
        {ruptureList.map((item, index) => (
          <li key={index}>{item.code}</li>
        ))}
      </ul>
    </div>
  );
}

export default Rupture;
