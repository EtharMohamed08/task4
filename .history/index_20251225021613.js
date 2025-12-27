import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
function readfile(){
    return JSON.parse(fs.readFileSync("./data.json","utf-8"))
}
function writefile(data){
   fs.writeFileSync("./data.json", JSO.stringify(data,null,2))
}
app.get("/users",(req,res)=>{

})