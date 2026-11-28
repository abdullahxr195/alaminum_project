import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import { connectDB } from "./server/src/config/db.js"

dotenv.config()

const app = express()
connectDB()



const port = process.env.PORT


app.listen(port,()=>{

console.log("server is connection on port" ,port)

}) 