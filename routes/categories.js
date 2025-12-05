import express from "express"
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const routercategories=express.Router()
// Pour obtenir __dirname en ES modules

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

// Chemin vers le fichier product.json dans le dossier data

const categoriesFilePath = path.join(__dirname, '../data/categories.json');

// Fonction pour lire les categoriess

const readcategories = () => {

  try {

    const data = fs.readFileSync(categoriesFilePath, 'utf8');

    return JSON.parse(data);

  } catch (error) {

    return [];

  }

};

// Fonction pour écrire les categoriess

const writecategories = (categories) => {

  console.log('Écriture dans:', categoriesFilePath);

  console.log('Données:', categories);

  fs.writeFileSync(categoriesFilePath, JSON.stringify(categories, null, 2));

  console.log('Fichier écrit avec succès');

};
routercategories.get('/', (req, res) => {
 const categories = readcategories();
 res.json(categories);
});
// Récupérer un categories par ID
routercategories.get('/:id', (req, res) => {
 const { id } = req.params;
 const categories = readcategories();
 const product = categories.find(p => p.id === parseInt(id));
 if (product) {
   res.json(product);
 } else {
   res.status(404).json({ "message": `categories avec ID ${id} non trouvé `});
 }
});
//Ajouter un categories
routercategories.post('/', (req, res) => {
 const categories = readcategories();
 console.log(req.body)
  const nouveaucategories = {
   id: categories.length > 0 ? Math.max(...categories.map(p => p.id)) + 1 : 1,
   ...req.body
 };
 categories.push(nouveaucategories);
  writecategories(categories);
 res.status(201).json({ message: 'categories créé', categories: nouveaucategories });
});

export default routercategories