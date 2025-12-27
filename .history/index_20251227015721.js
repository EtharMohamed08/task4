import express from "express"
import fs from "fs"
const app=express()
app.use(express.json())
function readfile(){
    return JSON.parse(fs.readFileSync("./data.json","utf-8"))
}
function writefile(data){
   fs.writeFileSync("./data.json", JSON.stringify(data,null,2))
}
app.post("/users",(req,res)=>{
const filedata=readfile();
const {name,age,email}=json.body()
const findemail=filedata.find((elem)=>{
   return elem.email===email

})
//  const findindexem=filedata.findIndex((elem)=>{
//    return elem.email===email

// })
if(!findemail){
    return res.json({"message":"User added successfully"})
}
res.json({
    id:filedata[filedata.length].id+1,
    age:age,
    email:email
})
    return res.json({"message":"Email already exists"})

    
})