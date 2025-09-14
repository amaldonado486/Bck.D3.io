import express from "express";
import { writeFile, readFile } from "node:fs/promises";
import bodyParser from "body-parser";
import cors from "cors";
import { nanoid } from "nanoid";
import { getPosts, addPost } from "./models/likeme.models.js";
import "dotenv/config";


// const app = express();
// // Middleware para parsear el cuerpo de las peticiones

const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Server listening on port http://localhost:${PORT}`);
// });

const app = express();
app.use(express.json());
//app.use(bodyParser.json());
app.listen(PORT, console.log("*** Server Likeme encendido¡ ***"))

// <--- Habilitamos CORS
app.use(cors());

// const getPosts = async () => {
//   const fsResponse = await readFile("Post.json", "utf-8");
//   const Posts = JSON.parse(fsResponse);
//   return Posts;
// };

app.get("/posts", async (req, res) => {
 try{
    const lstpost = await getPosts();
    res.status(200).json(lstpost);
 }
 catch(error){
        res.
        status(400).
        json({"message":error.message});
 }
});


app.post("/posts", async (req, res) => {

    try{
        const { titulo, img, descripcion, likes} = req.body;
        const addnewPost = await addPost(titulo, img, descripcion, likes);
        res.send("Post agregado con exito.");
    }
    catch(error){
        res.
        status(400).
        json({"message":error.message});
    }
   
});