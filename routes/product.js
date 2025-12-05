import express from "express"
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const routerproduit=express.Router()
// Pour obtenir __dirname en ES modules

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

// Chemin vers le fichier product.json dans le dossier data

const productsFilePath = path.join(__dirname, '../data/product.json');

// Fonction pour lire les produits

const readProducts = () => {

  try {

    const data = fs.readFileSync(productsFilePath, 'utf8');

    return JSON.parse(data);

  } catch (error) {

    return [];

  }

};

// Fonction pour écrire les produits

const writeProducts = (products) => {

  console.log('Écriture dans:', productsFilePath);

  console.log('Données:', products);

  fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));

  console.log('Fichier écrit avec succès');

};
routerproduit.get('/', (req, res) => {
 const products = readProducts();
 res.json(products);
});
// Récupérer un produit par ID
routerproduit.get('/:id', (req, res) => {
 const { id } = req.params;
 const products = readProducts();
 const product = products.find(p => p.id === parseInt(id));
 if (product) {
   res.json(product);
 } else {
   res.status(404).json({ "message": `Produit avec ID ${id} non trouvé `});
 }
});
//Ajouter un produit
routerproduit.post('/', (req, res) => {
 const products = readProducts();
 console.log(req.body)
  const nouveauProduit = {
   id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
   ...req.body
 };
 products.push(nouveauProduit);
  writeProducts(products);
 res.status(201).json({ message: 'Produit créé', produit: nouveauProduit });
});

export default routerproduit