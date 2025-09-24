import express from "express";
import pg from "pg";
import cors from "cors";

const app = express();
const port = 3000;

app.use(express.json())
app.use(cors())

const db = new pg.Client({
    user:"postgres",
    host:"localhost",
    database:"project",
    password:"22111998",
    port:5432
})

db.connect();

app.get("/",(req,res) => {
    res.send("Hello World!")
})

app.post("/post", async(req,res) => {
    const {title, description} = req.body;
    const trimmedTitle = title?.trim();
    const trimmedDescription = description?.trim();
    try{
        if (!trimmedTitle || !trimmedDescription){
            return res.status(400).json({message: "Missing/invalid request"})
        }else{
            const result = await db.query("INSERT INTO Todo(title,description) VALUES($1,$2)", [trimmedTitle,trimmedDescription])
            return res.status(201).json(result.rows[0])
            console.log(result.rows)
        }
    }catch(err){
        console.log(err.message)
        return res.status(500).json(err.message)
    }
     
})

app.get("/post", async(req,res) => {
    try{
        const result = await db.query("SELECT id, title, description FROM Todo")
        res.json(result.rows)
        console.log(result.rows)
    }catch(error){
        console.log(error.message)
    }
})

app.put("/post/:id", async(req,res) => {
    try{
        const {title,description} = req.body;
        const id = req.params.id;
        const trimmedTitle = title?.trim();
        const trimmedDescription = description?.trim();
        const result = await db.query("UPDATE Todo SET title = $1, description = $2 WHERE id = $3", [trimmedTitle,trimmedDescription,id])
        return res.status(201).json(result.rows[0])
        console.log(result.rows)
    }catch(error){
        console.log(error.message)
        return res.status(500).json(error.message)
    }
})

app.delete("/post/:id", async(req,res) => {
    try{
        const id = req.params.id;
        const result = await db.query("DELETE FROM Todo WHERE id = $1", [id])
        return res.status(204).json(result.rows[0])
        console.log(result.rows)
    }catch(error){
        console.log(error.message)
        return res.status(500).json(error.message) 
    }
})

app.listen(port, () => {
    console.log(`Server is up and running in port ${port}`)
})