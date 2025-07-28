import express from "express";
import { fetch } from "undici-types"; // pour faire la requête HTTP
import cors from "cors";

const app = express();
app.use(cors()); // Permet à ton frontend (localhost:3000) d'accéder à ce serveur

app.get("/api/data", async (req, res) => {
  try {
    // const response = await fetch('http://192.168.100.3:8090/4DCGI/APPRO');
    const response = await fetch("testdata.txt");

    const text = await response.text(); // Si c’est du texte brut (pas JSON)

    res.send(text);
  } catch (error) {
    console.error("Erreur de récupération :", error);
    res.status(500).send("Erreur lors de la récupération des données");
  }
});

app.listen(3001, () => {
  console.log("Serveur proxy Express sur http://localhost:3001");
});
