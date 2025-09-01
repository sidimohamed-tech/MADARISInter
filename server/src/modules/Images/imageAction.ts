import fs from "fs";
import path from "path";
import { Request, Response } from "express";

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
    req: Request<unknown, unknown, AddProductRequestBody>,
    res: Response
): Promise<void> => {
    try {
        const { code, designation, casier, stock0, stock1, appro, image } = req.body;
        // console.log(req.body);

        // Sauvegarde l'image
            const base64Data = image.replace(/^data:image\/png;base64,/, "");
            const imgDir = path.join(__dirname, "../../../../client/public/images/ImagesRIMSoft/1");
            if (!fs.existsSync(imgDir)) {
                fs.mkdirSync(imgDir, { recursive: true });
            }
            const imgPath = path.join(imgDir, `${code}.png`);
            fs.writeFileSync(imgPath, base64Data, "base64");
          

        // Ajoute la ligne dans testdata.txt
    const txtPath = path.join(__dirname, "..", "testdata.txt");
        const line = `${code}\t${designation}\t${casier}\t${stock0}\t${stock1}\t${appro}\t${code}.png\n`;
        fs.appendFileSync(txtPath, line);

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: "Erreur serveur" });
    }
};
export default {addProduct};