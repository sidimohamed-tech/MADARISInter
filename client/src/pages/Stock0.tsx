// App.tsx
import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import "./Stk0.css";
import BarcodeScan from "../components/Barcode";
import { BackHomeButton } from "../components/BackHomeButton";
interface item {
  code: string;
  designation: string;
  casier: string;
  stock0: string;
  stock1: string;
  appro: string;
  imagesUrl: string;
}
function Stock0Page() {
  const [code, setCode] = useState("41.1");
  const [rupDepot, setRupDepot] = useState(true);
  const [retVte, setRetVte] = useState(true);

  const [products, setProducts] = useState<item[]>([]);
  const [result, setResult] = useState<item | null>(null);

  // Supprimé l'état 'item' et la fonction clearItem car inutilisés ou incorrects

  const keypadRows = [
    ["0", "1", "2"],
    ["3", "4", "5"],
    ["6", "7", "8"],
    ["9", "#", "."],
  ];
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
          console.log("Data fetched successfully:", myData);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []); // 'products' n'est pas une dépendance ici, on logge myData
  function addDigit(d: string) {
    setCode((c) => (c + d).slice(0, 8));
  }

  function clearAll() {
    setCode("");
  }

  function clearItem() {
    setItem({
      designation: "",
      price: "",
      stk0: "",
      stk1: "",
      casier: "",
      depot: "",
      ddestk0: "",
      image: "",
    });
  }
  const handleSearch = () => {
    // on cherche l’objet qui correspond exactement au code saisi
    const found = products.find((item) => item.code === code.trim());
    setResult(found || null);
  };
  return (
    <div className="screen">
      <BackHomeButton />
      <div className="app">
        {/* Top row: label+input+status + keypad (responsive) */}
        <div className="top">
          <div className="codeBlock">
            <span className="codeLabel">Code</span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="codeInput"
              placeholder="00.0"
            />
            <div
              className={`status ${code ? "ok" : "idle"}`}
              aria-label={code ? "Code saisi" : "Saisir un code"}
              onClick={handleSearch}
              tabIndex={0}
              onKeyUp={(e) => {
                if (e.key === "Enter" || e.key === " ") handleSearch();
              }}
              role="button"
            >
              <Check size={18} />
            </div>
          </div>

          <div className="keypad" aria-label="Clavier numérique">
            {keypadRows.map((row) => (
              <div className="keyRow" key={row.join("")}>
                {" "}
                {/* clé unique par ligne */}
                {row.map((k) => (
                  <button
                    key={k}
                    className="key"
                    onClick={() => addDigit(k)}
                    type="button"
                  >
                    {k}
                  </button>
                ))}
              </div>
            ))}
            <button className="key clear" onClick={clearAll} type="button">
              Effacer
            </button>
          </div>
        </div>

        {/* Product card */}
        <div className="card">
          <div className="cardHead">
            <div className="codeView">{result?.code || "--"}</div>
            <div className="title">
              {result?.designation || "Nom de l'article"}
            </div>
          </div>

          <div className="cardBody">
            <div className="imageBox">
              {result?.imagesUrl ? (
                <img
                  src={`../../public/images/ImagesRIMSoft/1/${result.imagesUrl}`}
                  alt="visuel"
                />
              ) : (
                <span className="placeholder">Image</span>
              )}
            </div>

            <div className="fields">
              {(
                [
                  ["Stock 0", "stock0"],
                  ["Stock 1", "stock1"],
                  ["Casier", "casier"],
                  ["Appro", "appro"],
                ] as const
              ).map(([label, key]) => (
                <React.Fragment key={key}>
                  <span className="fieldLabel">{label}:</span>
                  <input
                    value={result ? result[key as keyof item] : ""}
                    onChange={(e) => {
                      if (key === "appro" && result) {
                        const newValue = e.target.value;
                        setResult({ ...result, [key]: newValue });
                        // Récupère l'existant
                        const all = localStorage.getItem("ddestk0") || "";
                        const pairs = all
                          .split("/")
                          .filter(Boolean)
                          .map((p) => {
                            const [c, v] = p.split(";");
                            return { c, v };
                          });
                        // Met à jour ou ajoute le code courant
                        const idx = pairs.findIndex((p) => p.c === result.code);
                        if (idx >= 0) {
                          pairs[idx].v = newValue;
                        } else {
                          pairs.push({ c: result.code, v: newValue });
                        }
                        // Reconstruit la chaîne et stocke
                        const newAll = pairs
                          .map((p) => `${p.c};${p.v}`)
                          .join("/");
                        localStorage.setItem("ddestk0", newAll);
                      }
                    }}
                    className="fieldInput"
                    readOnly={key !== "appro"}
                    placeholder={label}
                    title={label}
                  />
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="checks">
            <label className="check">
              <input
                type="checkbox"
                checked={rupDepot}
                onChange={(e) => setRupDepot(e.target.checked)}
              />
              <span>RupDépôt</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={retVte}
                onChange={(e) => setRetVte(e.target.checked)}
              />
              <span>RetVte</span>
            </label>
          </div>
        </div>

        <div className="actions">
          <button
            type="button"
            onClick={async () => {
              const initials = prompt("Veuillez entrer vos initiales :");
              if (!initials) return;

              const approValue = localStorage.getItem("ddestk0");
              if (!approValue) {
                alert("Aucune donnée à enregistrer.");
                return;
              }

              // Format du rapport
              const rapport = `APPRO par ${initials} : ${approValue}`;

              // Nom du fichier
              const now = new Date();
              const pad = (n: number) => n.toString().padStart(2, "0");
              const fileName = `ddestk0_${now.getFullYear()}-${pad(
                now.getMonth() + 1
              )}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(
                now.getMinutes()
              )}.txt`;

              // Envoi au backend
              await fetch(`${import.meta.env.VITE_API_URL}/api/save-reports`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  fileName,
                  content: rapport,
                }),
              });

              // Vide le localStorage
              localStorage.removeItem("ddestk0");

              alert("Rapport enregistré et localStorage vidé !");
            }}
            className="newBtn"
          >
            Enregistrer le rapport
          </button>
        </div>
      </div>
      <BarcodeScan
        onScan={(scannedCode) => {
          setCode(scannedCode);
          // Lance la recherche automatiquement
          const found = products.find(
            (item) => item.code === scannedCode.trim()
          );
          setResult(found || null);
        }}
      />
    </div>
  );
}
export default Stock0Page;
