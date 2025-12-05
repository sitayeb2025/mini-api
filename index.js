import express from "express"
import routerproduit from "./routes/product.js"
import routercategories from "./routes/categories.js"
const a = express()
a.use(express.json());
a.get("/api",(req, res)=>{
    res.send("api fonction correctement")
})
a.use("/produit",routerproduit)
a.use("/categories",routercategories)
a.use((req,res,next)=>{
    res.status(404).send("la route que vous cherchez n'existe pas")
})
a.listen(3000,()=>{console.log("serveur marche correctement")})