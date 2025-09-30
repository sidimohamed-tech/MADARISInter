import { log } from "node:console";
import type { Request, Response } from "express";
import { promises as fs } from "node:fs";
import path from "node:path";

// Interface pour les produits (identique à votre version)
interface Product {
  code: string;
  designation: string;
  casier: string;
  stock0: string;
  stock1: string;
  appro: string;
  imagesUrl: string;
}

// Interface pour les données de rapport
interface ReportData {
  metadata: {
    exportDate: string;
    appVersion: string;
  };
  data: Record<string, string>;
}

/**
 * Parse les données produits (identique à votre version)
 */
const parseData = (data: string): Product[] => {
  const lines = data.trim().split(/\r?\n/);
  return lines
    .slice(1)
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const parts = line.split("\t");
      return {
        code: parts[0] || "",
        designation: parts[1] || "",
        casier: parts[2] || "",
        stock0: parts[3] || "",
        stock1: parts[4] || "",
        appro: parts[5] || "",
        imagesUrl: parts[6] || "",
      };
    });
};

/**
 * Fonction pour sauvegarder les rapports (même style que fetchData)
 */
const saveReports = async (req: Request, res: Response) => {
  try {
    const { fileName, data, userName } = req.body;
    console.log("Corps de la requête reçu :", req.body);

    // Vérifie les valeurs de fileName et data
    if (!fileName || typeof fileName !== "string") {
      console.error("fileName manquant ou invalide :", fileName);
      res.status(400).json({ error: "fileName manquant ou invalide" });
      return;
    }

    if (!data || typeof data !== "string") {
      console.error("data manquant ou invalide :", data);
      res.status(400).json({ error: "data manquant ou invalide" });
      return;
    }

    const reportsDir = path.join(__dirname, "../../../client/public/rapport");
    await fs.mkdir(reportsDir, { recursive: true });

    // Génère un nom de fichier basé sur la clé, la date et l'heure
    const parsedData = JSON.parse(data); // Parse les données JSON
    const keys = Object.keys(parsedData.data);
    const primaryKey = keys.length > 0 ? keys[0] : "rapport";
    const generatedFileName = `${primaryKey}_${req.body.dateStr}_${req.body.timeStr}.txt`;

    // Sauvegarde le rapport dans un fichier texte
    try {
      let formattedData = "";

      // Convertit les données en texte lisible sans répétition
      for (const [key, value] of Object.entries(parsedData.data)) {
        const cleanedValue =
          typeof value === "string"
            ? value.replace(new RegExp(`^${key} par .*?:\s*`), "")
            : value;
        formattedData += `${key} validé par ${userName || "inconnu"}: ${cleanedValue}\n`;
      }

      await fs.writeFile(
        path.join(reportsDir, generatedFileName),
        formattedData,
      );
    } catch (writeError) {
      console.error("Erreur lors de la sauvegarde du fichier :", writeError);
      res
        .status(500)
        .json({ error: "Erreur lors de la sauvegarde du fichier" });
      return;
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Erreur sauvegarde rapport :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

/**
 * Fonction fetchData (votre version exacte)
 */
const fetchData = async (req: Request, res: Response) => {
  try {
    const filePath = path.join(__dirname, "testdata.txt");
    const data = await fs.readFile(filePath, "utf-8");

    if (data) {
      const parsedProducts = parseData(data);
      res.json(parsedProducts);
    } else {
      res.status(404).send("Data not found");
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).send("Error fetching or parsing data");
  }
};

// Export dans le même style que votre code original
export default {
  fetchData,
  saveReports,
};
