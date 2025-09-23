import fs from "node:fs";
import path from "node:path";
import type { Request, Response } from "express";

// ...existing code...

interface AddProductRequestBody {
  code: string;
  designation: string;
  casier: string;
  stock0: string;
  stock1: string;
  appro: string;
  image: string;
}

const addProduct = async (
  req: Request<
    unknown,
    unknown,
    AddProductRequestBody & { overwrite?: boolean }
  >,
  res: Response,
): Promise<void> => {
  try {
    const {
      code,
      designation,
      casier,
      stock0,
      stock1,
      appro,
      image,
      overwrite,
    } = req.body;
    const base64Data = image.replace(/^data:image\/png;base64,/, "");
    const imgDir = path.join(
      __dirname,
      "../../../../client/public/images/ImagesRIMSoft/1",
    );
    if (!fs.existsSync(imgDir)) {
      fs.mkdirSync(imgDir, { recursive: true });
    }
    const imgPath = path.join(imgDir, `${code}.png`);

    // Si l'image existe déjà et qu'on ne demande pas d'écrasement
    if (fs.existsSync(imgPath) && !overwrite) {
      // Lit l'ancienne image en base64
      const oldImageBuffer = fs.readFileSync(imgPath);
      const oldImageBase64 = `data:image/png;base64,${oldImageBuffer.toString("base64")}`;
      // Retourne les deux images pour l'aperçu côté client
      res.status(409).json({
        conflict: true,
        message: "L'image existe déjà.",
        oldImage: oldImageBase64,
        newImage: image,
      });
      return;
    }

    // Sauvegarde l'image (nouvelle ou écrasement)
    fs.writeFileSync(imgPath, base64Data, "base64");
    console.log("Image saved:", imgPath);

    // Ajoute ou écrase la ligne dans testdata.txt
    const txtPath = path.join(__dirname, "..", "testdata.txt");
    const line = `${code}\t${designation}\t${casier}\t${stock0}\t${stock1}\t${appro}\t${code}.png\n`;
    let lines: string[] = [];
    if (fs.existsSync(txtPath)) {
      const content = fs.readFileSync(txtPath, "utf8");
      lines = content.split(/\r?\n/).filter(Boolean);
    }
    const codePrefix = `${code}\t`;
    let found = false;
    const newLines = lines.map((l) => {
      if (l.startsWith(codePrefix)) {
        found = true;
        return line.trim();
      }
      return l;
    });
    if (!found) {
      newLines.push(line.trim());
    }
    fs.writeFileSync(txtPath, newLines.join("\n") + "\n", "utf8");

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
export default { addProduct };
