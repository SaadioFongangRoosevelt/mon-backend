const express = require("express");
const app = express();
const PORT = 5000;


app.use(express.json());

let articles = [
  { id: 1, libelle: "Nivea", prixUnitaire: 3000, quantite: 30 },
  { id: 2, libelle: "Nutella", prixUnitaire: 7000, quantite: 20 },
  { id: 3, libelle: "Coca-Cola", prixUnitaire: 1000, quantite: 15 },
  { id: 4, libelle: "Dolait", prixUnitaire: 900, quantite: 25 },
];

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});