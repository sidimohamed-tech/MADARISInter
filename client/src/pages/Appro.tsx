import React, { useEffect } from "react";
import { useState } from "react";
import { useOutletContext } from "react-router";
function Appro() {
  const { approList, setApproList } = useOutletContext();
  const [text, setText] = useState([]);
  useEffect(() => {
    const getData = async () => {
      try {
        const result = await fetch(
          `${import.meta.env.VITE_API_URL}/api/appro`,
          {
            method: "GET",
            headers: {
              "content-type": "application/json",
            },
          }
        );
        if (result.ok) {
          const myData = await result.json();
          setText(myData);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []);
  console.log("Text:", text);
  console.log(text[1]);

  return (
    // <div>
    //   {approList.map((item, index) => (
    //     <div key={index}>
    //       <p>Code: {item.code}</p>
    //       <p>Quantité: {item.quantité}</p>
    //     </div>
    //   ))}
    //   <button
    //     type="button"
    //     onClick={() => {
    //       const formattedText = approList
    //         .map((item) => [item.code, item.quantité].join("\t"))
    //         .join("--");
    //       setText(formattedText);
    //       console.log("Formatted Text:", formattedText);
    //     }}
    //   >
    //     format texte
    //   </button>
    // </div>
    <div>
      {text.map((item, index) => (
        <div key={index}>
          <p>Code: {item.code}</p>
          <p>Designation: {item.designation}</p>
          <p>Casier: {item.casier}</p>
          <p>Stock0: {item.stock0}</p>
          <p>Stock1: {item.stock1}</p>
          <p>Appro: {item.appro}</p>
          <p>Images URL: {item.imagesUrl}</p>
        </div>
      ))}
      <h1>hello</h1>
    </div>
  );
}

export default Appro;
