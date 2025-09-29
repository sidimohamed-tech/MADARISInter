// Stock0Page.tsx
import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import "./Stk0.css";
import BarcodeScan from "../components/Barcode";
import { BackHomeButton } from "../components/BackHomeButton";
import { addToCart, cartCount } from "../utils/cart"; // NEW
import { Link } from "react-router"; // NEW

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
  const [code, setCode] = useState("");
  const [rupDepot, setRupDepot] = useState(true);
  const [retVte, setRetVte] = useState(true);

  const [products, setProducts] = useState<item[]>([]);
  const [result, setResult] = useState<item | null>(null);

  // Compteur panier pour badge UI
  const [count, setCount] = useState<number>(cartCount()); // NEW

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
            headers: { "content-type": "application/json" },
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
  }, []);

  function addDigit(d: string) {
    setCode((c) => (c + d).slice(0, 8));
  }

  function clearAll() {
    setCode("");
  }

  // ⚠️ Tu avais une fonction clearItem qui manipulait un state inexistant → supprimée

  const handleSearch = () => {
    const found = products.find((item) => item.code === code.trim());
    setResult(found || null);
  };

  return (
    <div className="screen">
      <BackHomeButton />

      {/* Barre d'actions: bouton Panier */}
      <div
        className="actionsBar"
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <Link to="/cart" className="cartBtn" style={{ position: "relative" }}>
          🧺 Panier
          {count > 0 && (
            <span
              style={{
                position: "absolute",
                top: -6,
                right: -10,
                background: "#ef4444",
                color: "white",
                borderRadius: 999,
                padding: "0 6px",
                fontSize: 12,
                lineHeight: "18px",
                minWidth: 18,
                textAlign: "center",
              }}
            >
              {count}
            </span>
          )}
        </Link>
      </div>

      <div className="app">
        {/* Top row: label+input+status + keypad */}
        <div className="top">
          <div className="codeBlock">
            <span className="codeLabel">Code</span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="codeInput"
              placeholder="00.0"
            />
            <button
              type="button"
              className={`status ${code ? "ok" : "idle"}`}
              aria-label={code ? "Code saisi" : "Saisir un code"}
              onClick={handleSearch}
              onKeyUp={(e) => {
                if (e.key === "Enter" || e.key === " ") handleSearch();
              }}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                margin: 0,
                cursor: "pointer",
              }}
            >
              <Check size={18} />
            </button>
          </div>

          <div className="keypad" aria-label="Clavier numérique">
            {keypadRows.map((row) => (
              <div className="keyRow" key={row.join("")}>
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

                        // Mise à jour du stockage appro existant
                        const all = localStorage.getItem("ddestk0") || "";
                        const pairs = all
                          .split("/")
                          .filter(Boolean)
                          .map((p) => {
                            const [c, v] = p.split(";");
                            return { c, v };
                          });

                        const idx = pairs.findIndex((p) => p.c === result.code);
                        if (idx >= 0) pairs[idx].v = newValue;
                        else pairs.push({ c: result.code, v: newValue });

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

          {/* NEW: bouton Ajouter au panier */}
          <div
            className="actions"
            style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
          >
            <button
              type="button"
              disabled={!result}
              onClick={() => {
                if (!result) return;
                addToCart({
                  code: result.code,
                  designation: result.designation,
                  qty: 1,
                  casier: result.casier,
                  stock0: result.stock0,
                  stock1: result.stock1,
                  appro: result.appro,
                  imagesUrl: result.imagesUrl,
                });
                setCount(cartCount());
              }}
              className="newBtn"
              title="Ajouter 1 au panier"
            >
              Ajouter au panier
            </button>

            {/* Bouton existant de sauvegarde “appro” conservé */}
            <button
              type="button"
              onClick={async () => {
                const initials = prompt("Veuillez entrer vos initiales :");
                if (!initials) return;

                const approValue = localStorage.getItem("ddestk0");
                if (!approValue) {
                  alert("Aucune donnée à enregistrer.");
                  return;
                }

                const now = new Date();
                const pad = (n: number) => n.toString().padStart(2, "0");
                const fileName = `ddestk0_${now.getFullYear()}-${pad(
                  now.getMonth() + 1
                )}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(
                  now.getMinutes()
                )}.txt`;

                const rapport = `APPRO par ${initials} : ${approValue}`;

                await fetch(
                  `${import.meta.env.VITE_API_URL}/api/save-reports`,
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ fileName, content: rapport }),
                  }
                );

                localStorage.removeItem("ddestk0");
                alert("Rapport enregistré et localStorage vidé !");
              }}
              className="newBtn"
            >
              Enregistrer le rapport
            </button>
          </div>
        </div>
      </div>

      <BarcodeScan
        onScan={(scannedCode) => {
          setCode(scannedCode);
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
