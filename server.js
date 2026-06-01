const express = require("express");
const app = express();
const PORT = 5000;


app.use(express.json());

let articles = [
  { id: 1, libelle: "Nivea", prixUnitaire: 3000, quantite: 30 },
  { id: 2, libelle: "Nutella", prixUnitaire: 7000, quantite: 20 },
  { id: 3, libelle: "Coca-Cola", prixUnitaire: 1000, quantite: 15 },
  { id: 4, libelle: "Dolait", prixUnitaire: 900, quantite: 25 },
  { id: 5, libelle: "Pain", prixUnitaire: 100, quantite: 100 },
  { id: 6, libelle: "paquet de sucre", prixUnitaire: 700, quantite: 20 },
  { id: 7, libelle: "Mayor", prixUnitaire: 1500, quantite: 50 },
];

app.get('/api/articles', (req,res) => {
  res.json(articles);
  //req.status(200).json(articles);
});

app.post('/api/articles', (req, res) => {
  const newArticle = req.body;
  articles.push(newArticle);
  res.status(201).json({
    message: "Un nouvel article ajoute avec succes",
    article: newArticle
  });
});

app.listen(PORT, () => {
  console.log(`Notre serveur tourne sur http://localhost:${PORT}`);
});