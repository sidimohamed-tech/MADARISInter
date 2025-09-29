import { useEffect, useState } from "react";
import { BackHomeButton } from "../components/BackHomeButton";
import "./AlertesPage.css";

interface Product {
  code: string;
  designation: string;
  stock1: number;
  casier: string;
  imagesUrl?: string;
}

export default function AlertesPage() {
  const [alertProducts, setAlertProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/appro`);
      if (res.ok) {
        const data = await res.json();
        const lowStockProducts = data.filter(
          (p: Product) => Number(p.stock1) < 10
        );
        setAlertProducts(lowStockProducts);

        // Envoie une alerte Telegram pour chaque produit en dessous de 10
        for (const p of lowStockProducts) {
          await fetch(`${import.meta.env.VITE_API_URL}/api/telegram-alert`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              code: p.code,
              designation: p.designation,
              stock: p.stock1,
            }),
          });
        }
      }
    }
    fetchProducts();
  }, []);

  return (
    <div className="screen">
      <BackHomeButton />
      <h1 className="alertes-title">Alertes Stock Faible</h1>
      {alertProducts.length === 0 ? (
        <p className="alertes-empty">Aucun produit en alerte.</p>
      ) : (
        <table className="alertes-table">
          <thead>
            <tr>
              <th>Photo</th>
              <th>Code</th>
              <th>Désignation</th>
              <th>Stock1</th>
              <th>Casier</th>
            </tr>
          </thead>
          <tbody>
            {alertProducts.map((p) => (
              <tr
                key={p.code}
                className={Number(p.stock1) < 2 ? "alertes-row-low" : ""}
              >
                <td>
                  {p.imagesUrl ? (
                    <img
                      src={
                        p.imagesUrl.startsWith("http")
                          ? p.imagesUrl
                          : `/images/ImagesRIMSoft/1/${p.imagesUrl}`
                      }
                      alt={p.designation}
                      className="alertes-photo"
                    />
                  ) : (
                    <span className="alertes-photo-missing">—</span>
                  )}
                </td>
                <td>{p.code}</td>
                <td>{p.designation}</td>
                <td className="alertes-stock1">{p.stock1}</td>
                <td>{p.casier}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
