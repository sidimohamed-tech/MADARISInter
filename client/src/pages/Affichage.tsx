import { useEffect, useState } from "react";
import "./Affichage.css";
import { useOutletContext } from "react-router";
import PopoverFormFeedbackExample from "../components/Remarque";
import { BackHomeButton } from "../components/BackHomeButton";
interface Product {
  code: string;
  designation: string;
  casier: string;
  stock0: string;
  stock1: string;
  appro: string;
  imagesUrl: string;
}

function Affichage() {
  const urlImages = import.meta.env.VITE_API_URL + "/ImagesRIMSoft/";
  const {
    LivCom,
    setLivCom,
    lp,
    setLp,
    approList,
    setApproList,
    ruptureList,
    setRuptureList,
    approDepotsList,
    setApproDepotsList,
  } = useOutletContext();
  const [TheName, setTheName] = useState("");
  // États pour stocker toutes les valeurs d'inputs
  const [inputValues, setInputValues] = useState<{
    casier: Record<string, string>;
    stk0: Record<string, string>;
    stk1: Record<string, string>;
    appro: Record<string, string>;
    depôt: Record<string, string>;
    rupture: Record<string, string>;
    partiel: Record<string, string>;
  }>(() => {
    const loadFromStorage = (key: string) => {
      const saved = localStorage.getItem(key);
      if (!saved) return {};
      return saved.split("/").reduce((acc, pair) => {
        const [code, value] = pair.split(";");
        return { ...acc, [code]: value };
      }, {});
    };

    return {
      casier: loadFromStorage("casierValues"),
      stk0: loadFromStorage("Nstk0"),
      stk1: loadFromStorage("stk1Values"),
      appro: loadFromStorage("approValues"),
      depôt: loadFromStorage("depôtValues"),
      rupture: loadFromStorage("ruptureValues"),
      partiel: loadFromStorage("partielValues"),
    };
  });

  const [products, setProducts] = useState<Product[]>([]);

  // Fonction générique pour gérer les changements
  const handleInputChange = (
    type:
      | "casier"
      | "stk0"
      | "stk1"
      | "appro"
      | "depôt"
      | "rupture"
      | "partiel",
    productCode: string,
    value: string
  ) => {
    setInputValues((prev) => {
      const newValues = {
        ...prev,
        [type]: {
          ...prev[type],
          [productCode]: value,
        },
      };

      // Sauvegarde dans le localStorage
      const storageString = Object.entries(newValues[type])
        .filter(([_, val]) => val)
        .map(([code, val]) => `${code};${val}`)
        .join("/");

      const storageKey =
        type === "appro" ||
        type === "rupture" ||
        type === "partiel" ||
        type === "depôt"
          ? type
          : `N${type}`;
      localStorage.setItem(storageKey, storageString);

      return newValues;
    });
  };

  // Fonction pour sauvegarder dans le dossier rapport
  const handleExportToFiles = async () => {
    try {
      if (localStorage.length === 0) {
        alert("Aucune donnée à exporter !");
        return;
      }

      const userName = prompt("Veuillez entrer vos initiales :");
      if (!userName || userName.trim() === "") {
        alert("Les initiales sont obligatoires pour valider le rapport.");
        return;
      }

      setTheName(userName.trim());

      const keys = [
        "Ncasier",
        "Nstk0",
        "Nstk1",
        "appro",
        "depôt",
        "rupture",
        "partiel",
      ];

      const today = new Date();
      const dateStr = `${today.getFullYear()}-${(today.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${today.getDate().toString().padStart(2, "0")}`;
      const timeStr = `${today.getHours().toString().padStart(2, "0")}-${today
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;

      const allData = {
        metadata: {
          exportDate: new Date().toISOString(),
          appVersion: "1.0",
        },
        data: {} as Record<string, string>,
      };

      for (const key of keys) {
        const data = localStorage.getItem(key);

        if (data) {
          allData.data[key] = `${key} par ${TheName}: ${data}`;
        }
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/save-reports`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: JSON.stringify(allData),
            dateStr,
            timeStr,
            fileName: `${dateStr}_${timeStr}_report.json`,
            userName: TheName,
          }),
        }
      );

      if (response.ok) {
        alert("Rapports sauvegardés avec succès !");
        localStorage.clear();
      } else {
        throw new Error("Erreur lors de la sauvegarde");
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Une erreur est survenue lors de la sauvegarde");
    }
  };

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
          setProducts(myData);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []);

  const handleRuptureAction = async (productCode: string) => {
    try {
      const response = await fetch("/api/rupture", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productCode }),
      });
      const result = await response.json();
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const handleApproDepotAction = async (productCode: string) => {
    try {
      const response = await fetch("/api/appro-depot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productCode }),
      });
      const result = await response.json();
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const handleRuptureToggle = async (
    productCode: string,
    isChecked: boolean
  ) => {
    if (isChecked) {
      setRuptureList((prev: any[]) => [...prev, { code: productCode }]);
      await handleRuptureAction(productCode);
      handleInputChange("rupture", productCode, "true");
    } else {
      setRuptureList((prev: any[]) =>
        prev.filter((item) => item.code !== productCode)
      );
      handleInputChange("rupture", productCode, "false");
    }
  };

  const handleApproDepotsToggle = async (
    productCode: string,
    isChecked: boolean
  ) => {
    if (isChecked) {
      setApproDepotsList((prev: any[]) => [...prev, { code: productCode }]);
      await handleApproDepotAction(productCode);
      handleInputChange("depôt", productCode, "true");
    } else {
      setApproDepotsList((prev: any[]) =>
        prev.filter((item) => item.code !== productCode)
      );
      handleInputChange("depôt", productCode, "false");
    }
  };

  return (
    <div>
      <BackHomeButton />
      {/* Bouton Valider pour exporter les données */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <button
          type="button"
          className="glow-on-hover"
          onClick={handleExportToFiles}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Valider et Exporter
        </button>
      </div>

      <div className="products-container">
        {products.map((product) => (
          <div key={product.code} className="product-card">
            <div className="bloc1">
              <p>{product.code}</p>
              <p>{product.designation}</p>
            </div>
            <div className="bloc2">
              <div className="left">
                <div className="casier-block">
                  <div className="box blue">
                    <p>
                      casier <br />
                      {product.casier}
                    </p>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="casier"
                      className="input-card"
                      value={inputValues.casier[product.code] || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "casier",
                          product.code,
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>
                <div>
                  <div className="box green">
                    <p>
                      stk0 <br />
                      {product.stock0}
                    </p>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="stk0"
                      className="input-card"
                      value={inputValues.stk0[product.code] || ""}
                      onChange={(e) => {
                        handleInputChange("stk0", product.code, e.target.value);
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="box yellow">
                    <p>
                      stk1 <br />
                      {product.stock1}
                    </p>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="stk1"
                      className="input-card"
                      value={inputValues.stk1[product.code] || ""}
                      onChange={(e) =>
                        handleInputChange("stk1", product.code, e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <div className="box red">
                    <p>
                      appro <br />
                      {product.appro}
                    </p>
                  </div>
                  <div>
                    <div>
                      <input
                        type="text"
                        placeholder="valeur Appro"
                        className="input-card"
                        value={inputValues.appro[product.code] || ""}
                        onChange={(e) =>
                          handleInputChange(
                            "appro",
                            product.code,
                            e.target.value
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="right">
                <img
                  src={`../../public/images/ImagesRIMSoft/1/${product.imagesUrl}`}
                  alt="product"
                  className="product-image"
                />
              </div>
            </div>
            <div className="bloc3">
              <div className="checkbox-container">
                <input
                  type="checkbox"
                  id={`rupture-${product.code}`}
                  checked={ruptureList.some(
                    (item: any) => item.code === product.code
                  )}
                  onChange={(e) =>
                    handleRuptureToggle(product.code, e.target.checked)
                  }
                />
                <label htmlFor={`rupture-${product.code}`}>Rupture</label>
              </div>

              <div className="checkbox-container">
                <input
                  type="checkbox"
                  id={`approDepot-${product.code}`}
                  checked={approDepotsList.some(
                    (item: any) => item.code === product.code
                  )}
                  onChange={(e) =>
                    handleApproDepotsToggle(product.code, e.target.checked)
                  }
                />
                <label htmlFor={`approDepot-${product.code}`}>
                  Appro Dépôts
                </label>
              </div>

              <div className="checkbox-container">
                <input
                  type="checkbox"
                  id={`partiel-${product.code}`}
                  checked={inputValues.partiel[product.code] === "true"}
                  onChange={(e) =>
                    handleInputChange(
                      "partiel",
                      product.code,
                      e.target.checked ? "true" : "false"
                    )
                  }
                />
                <label htmlFor={`partiel-${product.code}`}>Partiel</label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Affichage;
