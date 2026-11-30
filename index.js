import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import { connectDB } from "./server/src/config/db.js"

dotenv.config()

const app = express()
connectDB()

app.get('/health',(req,res) =>{

res.send("the server is healthy")

})

const port = process.env.PORT


app.listen(port,()=>{

console.log("server is connection on port" ,port)

}) 