import { useEffect, useState } from "react";
import { BackHomeButton } from "../components/BackHomeButton";
import { loadCart, removeFromCart, setQty, clearCart } from "../utils/cart";
import type { CartItem } from "../utils/cart";
import { Link, useNavigate } from "react-router";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();

  const refresh = () => setItems(loadCart());
  useEffect(() => {
    refresh();
  }, []);

  const totalItems = items.reduce((n, i) => n + i.qty, 0);

  async function handleValidate() {
    if (items.length === 0) {
      alert("Le panier est vide.");
      return;
    }
    const nom = prompt("Entrez votre nom :");
    if (!nom) return;

    // Construire le rapport
    const lines = items.map(
      (i) =>
        `${i.code};${i.designation};qty=${i.qty};casier=${
          i.casier ?? ""
        };stock0=${i.stock0 ?? ""};stock1=${i.stock1 ?? ""};appro=${
          i.appro ?? ""
        }`
    );
    const body = `panier validé par ${nom}\n${lines.join("\n")}`;

    // Nom de fichier
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, "0");
    const fileName = `panier_${now.getFullYear()}-${pad(
      now.getMonth() + 1
    )}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(
      now.getMinutes()
    )}.txt`;

    try {
      // POST au backend
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/save-cart-report`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileName, content: body }),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi du rapport.");
      }

      clearCart();
      refresh();
      alert("Panier validé et envoyé !");
      navigate("/"); // retour à l'accueil (ajuste si besoin)
    } catch (error) {
      console.error("Erreur lors de la validation du panier :", error);
      alert(
        "Une erreur est survenue lors de l'envoi du rapport. Veuillez réessayer."
      );
    }
  }

  return (
    <div className="screen">
      <BackHomeButton />
      <div className="app">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <h2>🧺 Panier ({totalItems})</h2>
          <Link to="/" className="linkBtn">
            ← Continuer
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="card" style={{ padding: 16 }}>
            Votre panier est vide.
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflowX: "auto" }}>
            <table
              className="table"
              style={{ width: "100%", borderCollapse: "collapse" }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: 8 }}>Code</th>
                  <th style={{ textAlign: "left", padding: 8 }}>Désignation</th>
                  <th style={{ textAlign: "left", padding: 8 }}>Casier</th>
                  <th style={{ textAlign: "left", padding: 8 }}>Stock0</th>
                  <th style={{ textAlign: "left", padding: 8 }}>Stock1</th>
                  <th style={{ textAlign: "left", padding: 8 }}>Appro</th>
                  <th style={{ textAlign: "center", padding: 8, width: 140 }}>
                    Quantité
                  </th>
                  <th style={{ textAlign: "center", padding: 8, width: 100 }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.code} style={{ borderTop: "1px solid #eee" }}>
                    <td style={{ padding: 8 }}>{it.code}</td>
                    <td style={{ padding: 8 }}>{it.designation}</td>
                    <td style={{ padding: 8 }}>{it.casier}</td>
                    <td style={{ padding: 8 }}>{it.stock0}</td>
                    <td style={{ padding: 8 }}>{it.stock1}</td>
                    <td style={{ padding: 8 }}>{it.appro}</td>
                    <td style={{ padding: 8, textAlign: "center" }}>
                      <input
                        type="number"
                        min={0}
                        value={it.qty}
                        onChange={(e) => {
                          const q = parseInt(e.target.value || "0", 10);
                          setQty(it.code, isNaN(q) ? 0 : q);
                          refresh();
                        }}
                        style={{ width: 80, textAlign: "center" }}
                      />
                    </td>
                    <td style={{ padding: 8, textAlign: "center" }}>
                      <button
                        className="dangerBtn"
                        onClick={() => {
                          removeFromCart(it.code);
                          refresh();
                        }}
                      >
                        Retirer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                display: "flex",
                gap: 8,
                justifyContent: "flex-end",
                padding: 12,
              }}
            >
              <button
                className="secondaryBtn"
                onClick={() => {
                  clearCart();
                  refresh();
                }}
              >
                Vider le panier
              </button>
              <button className="primaryBtn" onClick={handleValidate}>
                Valider le panier
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
