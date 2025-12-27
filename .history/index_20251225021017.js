import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
const data=fs.readFileSync("./data.json
    ","utf-8")
app.get("/users",(req,res)=>{

})