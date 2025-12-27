import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
function readfile(){
    return json.parse(fs.readFileSync("./data.json","utf-8"))
}
function writefile(data){
   fs.writeFileSync("./data.json", json.stringify(data,null,2))
}
app.get("/users",(req,res)=>{

})