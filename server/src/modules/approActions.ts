import { log } from "console";
import type { Request, Response } from "express";
import { promises as fs } from "fs";
import path from "path";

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
    const { data, dateStr, timeStr } = req.body;
    console.log("corps de requete", req.body);

    const reportsDir = path.join(__dirname, "../client/public/rapport");

    // Créer le dossier s'il n'existe pas
    await fs.mkdir(reportsDir, { recursive: true });

    // Sauvegarder chaque clé dans un fichier séparé
    for (const [key, value] of Object.entries(data.data)) {
      const fileName = `${key}_${dateStr}_${timeStr}.txt`;
      await fs.writeFile(path.join(reportsDir, fileName), value as string);
    }

    // Sauvegarder le fichier JSON complet
    const completeFileName = `rapport_complet_${dateStr}_${timeStr}.json`;
    await fs.writeFile(
      path.join(reportsDir, completeFileName),
      JSON.stringify(data, null, 2),
    );

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Erreur sauvegarde rapport:", error);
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
