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
  try {
    const { libelle, prixUnitaire, quantite } = req.body || {};

    if (!libelle || prixUnitaire == null || quantite == null) {
      return res.status(400).json({
        message: "libelle, prixUnitaire et quantite sont obligatoires"
      });
    }

    
    if (typeof libelle !== "string") {
      return res.status(400).json({ message: "libelle doit être une chaîne" });
    }

    if (typeof prixUnitaire !== "number" || prixUnitaire <= 0) {
      return res.status(400).json({ message: "prixUnitaire doit être un nombre > 0" });
    }

    if (typeof quantite !== "number" || quantite < 0) {
      return res.status(400).json({ message: "quantite doit être un nombre >= 0" });
    }

    
    const newId = articles.length > 0
      ? Math.max(...articles.map(a => a.id)) + 1
      : 1;

    const newArticle = {
      id: newId,
      libelle: libelle.trim(),
      prixUnitaire,
      quantite
    };

    articles.push(newArticle);

    return res.status(201).json(newArticle);

  } catch (error) {
    console.error("Erreur POST /api/articles :", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});