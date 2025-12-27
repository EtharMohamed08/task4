import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
function readfile(){
    return json.parse(fs.readFileSync("./data.json","utf-8"))
}
function writefile(data){
    json.stringify(fs.writeFileSync("./data.json",data))
}
app.get("/users",(req,res)=>{

})