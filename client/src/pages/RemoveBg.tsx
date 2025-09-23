import React, { useState, useRef } from "react";
import { removeBackground } from "@imgly/background-removal";
import { BackHomeButton } from "../components/BackHomeButton";
export default function ProductEditor() {
  const [image, setImage] = useState(null);
  const [processed, setProcessed] = useState(null);
  const [details, setDetails] = useState("");
  const [productCode, setProductCode] = useState("");
  const canvasRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setProcessed(null);
    }
  };

  const runBackgroundRemoval = async () => {
    if (!image) return;

    try {
      const result = await removeBackground(image, {
        model: "medium",
      });

      const url = URL.createObjectURL(result);
      setProcessed(url);

      const img = new Image();
      img.src = url;
      img.onload = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        // Taille du canvas = image
        canvas.width = img.width;
        canvas.height = img.height;

        // Dessiner l'image
        ctx.drawImage(img, 0, 0);

        // Dessiner le texte si présent
        if (details) {
          const fontSize = Math.floor(img.width * 0.08); // texte plus grand (8% largeur)
          ctx.font = `${fontSize}px Arial`;
          ctx.fillStyle = "red";
          ctx.textBaseline = "top";
          ctx.textAlign = "center";

          // Position : centré en haut (comme les cheveux)
          const x = img.width / 2;
          const y = 10;

          ctx.fillText(details, x, y);
        }
      };
    } catch (err) {
      console.error("Erreur background removal:", err);
      alert("Impossible de supprimer le fond.");
    }
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    const fileName = productCode ? `${productCode}.png` : "produit.png";
    link.download = fileName;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="p-6">
      <BackHomeButton />
      <h1 className="text-xl font-bold mb-4">Éditeur produit (offline)</h1>

      {/* Upload */}
      <input type="file" accept="image/*" onChange={handleImageUpload} />

      <button
        type="button"
        onClick={runBackgroundRemoval}
        className="bg-blue-600 text-white px-4 py-2 rounded ml-2"
      >
        Supprimer le fond + Ajouter détails
      </button>

      {/* Entrées utilisateur */}
      {image && (
        <div className="mt-4 space-y-2">
          <input
            type="text"
            placeholder="Code produit (ex: ABC123)"
            className="border p-2 w-full"
            value={productCode}
            onChange={(e) => setProductCode(e.target.value)}
          />
          <input
            type="text"
            placeholder="Détails (ex: 1,25m)"
            className="border p-2 w-full"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>
      )}

      {/* Résultat */}
      {processed && (
        <div className="mt-6">
          {/* Aperçu 200x200px */}
          <div
            style={{
              width: 200,
              height: 200,
              overflow: "hidden",
              border: "1px solid #ccc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <canvas
              ref={canvasRef}
              className="border"
              style={{
                width: 200,
                height: 200,
                objectFit: "contain",
                display: "block",
              }}
              width={200}
              height={200}
            />
          </div>

          <button
            type="button"
            onClick={downloadImage}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4 block"
          >
            Télécharger l’image finale
          </button>
        </div>
      )}
    </div>
  );
}
