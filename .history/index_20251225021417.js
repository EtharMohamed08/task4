import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
function readfile(){
    return json.parse(fs.readFileSync("./data.json","utf-8"))
}
function writefile(){
    json.stringify(fs.)
}
app.get("/users",(req,res)=>{

})