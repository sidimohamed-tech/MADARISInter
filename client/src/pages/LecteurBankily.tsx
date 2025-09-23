import { useState } from "react";
import Tesseract from "tesseract.js";
import { BackHomeButton } from "../components/BackHomeButton";
type ExtractedType = { amount: string | null; date: string | null };
type ExpectedType = { amount: string; date: string };
type ResultType = { amountOk: boolean; dateOk: boolean };

export default function LecteurBankily() {
  const [image, setImage] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState("");
  const [extracted, setExtracted] = useState<ExtractedType>({
    amount: null,
    date: null,
  });
  const [expected, setExpected] = useState<ExpectedType>({
    date: "",
    amount: "",
  });
  const [result, setResult] = useState<ResultType | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const runOCR = () => {
    if (!image) return;
    Tesseract.recognize(image, "fra") // "fra" pour français
      .then(({ data: { text } }) => {
        // Filtrer uniquement les lignes utiles
        const lines = text.split(/\r?\n/);
        const filtered = lines
          .filter((line) =>
            /Receveur|Montant envoyé|Trs ID|Date et heure/.test(line)
          )
          .join("\n");
        setOcrText(filtered);

        // Extraction simple par regex sur le texte filtré
        const amountMatch = filtered.match(/Montant envoyé\s*:\s*(\d+)\s*MRU/);
        const dateMatch = filtered.match(
          /Date et heure\s*:\s*([\d-]+\s[\d:]+)/
        );

        setExtracted({
          amount: amountMatch ? amountMatch[1] : null,
          date: dateMatch ? dateMatch[1] : null,
        });
      });
  };

  const compareData = () => {
    if (!extracted.amount || !extracted.date) return;

    const amountOk = extracted.amount === expected.amount;
    const dateOk = extracted.date.startsWith(expected.date); // tolérance simple

    setResult({
      amountOk,
      dateOk,
    });
  };

  return (
    <div className="p-4">
      <BackHomeButton />
      <h1 className="text-xl font-bold">Vérification Bankily</h1>

      {/* Upload image */}
      <input
        title="image"
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      {image && <img src={image} alt="capture" className="w-64 mt-2" />}

      <button
        type="button"
        onClick={runOCR}
        className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
      >
        Lire la capture
      </button>

      {/* Résultats OCR */}
      {ocrText && (
        <div className="mt-2">
          <h2 className="font-semibold">Texte détecté :</h2>
          <pre className="bg-gray-100 p-2">{ocrText}</pre>
        </div>
      )}

      {/* Formulaire directeur */}
      <div className="mt-4">
        <h2 className="font-semibold">Entrée du directeur :</h2>
        <input
          type="text"
          placeholder="Montant prévu (ex: 800)"
          className="border p-1 mr-2"
          onChange={(e) => setExpected({ ...expected, amount: e.target.value })}
        />
        <input
          type="text"
          placeholder="Date prévue (ex: 18-08-25 19:31)"
          className="border p-1"
          onChange={(e) => setExpected({ ...expected, date: e.target.value })}
        />
        <button
          type="button"
          onClick={compareData}
          className="bg-green-500 text-white px-3 py-1 rounded ml-2"
        >
          Comparer
        </button>
      </div>

      {/* Résultat final */}
      {result && (
        <div className="mt-4">
          <h2 className="font-bold">Résultat :</h2>
          <p>
            Montant : {result.amountOk ? "✅ Correct" : "❌ Différent"} (
            trouvé: {extracted.amount}, prévu: {expected.amount})
          </p>
          <p>
            Date : {result.dateOk ? "✅ Correct" : "❌ Différent"} ( trouvé:{" "}
            {extracted.date}, prévu: {expected.date})
          </p>
        </div>
      )}
    </div>
  );
}
