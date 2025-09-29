import React, { useState, useRef } from "react";
import { removeBackground } from "@imgly/background-removal";
import { BackHomeButton } from "../components/BackHomeButton";

export default function ProductEditor() {
  const [image, setImage] = useState<File | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [productCode, setProductCode] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setProcessed(null);
    }
  };

  const runBackgroundRemoval = async () => {
    if (!image) return;

    try {
      const result = await removeBackground(image, { model: "medium" });
      const url = URL.createObjectURL(result);
      setProcessed(url);

      const img = new Image();
      img.src = url;
      img.onload = () => {
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = img.width;
        tempCanvas.height = img.height;
        const tempCtx = tempCanvas.getContext("2d");
        if (!tempCtx) return;
        tempCtx.drawImage(img, 0, 0);

        // Analyse pixels visibles pour trouver la bounding box
        const imageData = tempCtx.getImageData(0, 0, img.width, img.height);
        const data = imageData.data;
        let minX = img.width,
          minY = img.height,
          maxX = 0,
          maxY = 0;
        for (let y = 0; y < img.height; y++) {
          for (let x = 0; x < img.width; x++) {
            const a = data[(y * img.width + x) * 4 + 3];
            if (a > 10) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          alert("Aucun produit détecté.");
          return;
        }

        // Marge autour
        const MARGIN = 10;
        let padMinX = Math.max(0, minX - MARGIN);
        let padMinY = Math.max(0, minY - MARGIN);
        let padMaxX = Math.min(img.width - 1, maxX + MARGIN);
        let padMaxY = Math.min(img.height - 1, maxY + MARGIN);

        let cropW = padMaxX - padMinX + 1;
        let cropH = padMaxY - padMinY + 1;

        // Si l’objet touche un bord → padding transparent
        const missingLeft = Math.max(0, MARGIN - (minX - padMinX));
        const missingTop = Math.max(0, MARGIN - (minY - padMinY));
        const missingRight = Math.max(0, MARGIN - (padMaxX - maxX));
        const missingBottom = Math.max(0, MARGIN - (padMaxY - maxY));

        const finalW = cropW + missingLeft + missingRight;
        const finalH = cropH + missingTop + missingBottom;

        // Canvas final
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = finalW;
        canvas.height = finalH;
        ctx.clearRect(0, 0, finalW, finalH);

        ctx.drawImage(
          img,
          padMinX,
          padMinY,
          cropW,
          cropH,
          missingLeft,
          missingTop,
          cropW,
          cropH
        );

        // Texte optionnel
        if (details) {
          const fontSize = Math.floor(finalW * 0.08);
          ctx.font = `${fontSize}px Arial`;
          ctx.fillStyle = "red";
          ctx.textBaseline = "top";
          ctx.textAlign = "center";
          ctx.fillText(details, finalW / 2, 10);
        }
      };
    } catch (err) {
      console.error("Erreur background removal:", err);
      alert("Impossible de supprimer le fond.");
    }
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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
      <label htmlFor="file-upload">Image produit :</label>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        title="Choisir une image"
      />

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
            className="removebg-preview"
            style={{
              width: 100,
              height: 100,
              overflow: "hidden",
              border: "1px solid #ccc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <canvas
              ref={canvasRef}
              className="removebg-canvas"
              style={{
                width: 100,
                height: 100,
                objectFit: "contain",
                display: "block",
              }}
              width={100}
              height={100}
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
