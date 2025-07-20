import React from "react";
import { Link } from "react-router";
import { useOutletContext } from "react-router";

function ApproDepôts() {
  const { approDepotsList, setApproDepotsList } = useOutletContext();
  return (
    <div>
      <p>approdepots</p>
      <ul>
        <li>
          {approDepotsList.map((item, index) => (
            <li key={index}>{item.code}</li>
          ))}
        </li>
      </ul>
    </div>
  );
}

export default ApproDepôts;
