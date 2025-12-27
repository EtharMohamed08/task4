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
const {name,age,email}=req.body
const findemail=filedata.find((elem)=>{
   return elem.email===email

})
if(findemail){
        return res.json({"message":"Email already exists"})

}
const newUser={
    id:filedata.length?filedata[filedata.length-1].id+1:1,
    name,
    age:age,
    email:email
}
filedata.push(newUser);
writefile(filedata);
    return  res.json({
    message: "User added successfully",
    user: newUser
  });

    
})
app.listen(3000,()=>{
    console.log("start")
})
app.patch("/users/:id",(req,res)=>{
    const {age}=req.body
    const { name, age, email } = req.body;

if (name) filedata[findindex].name = name;
if (age) filedata[findindex].age = age;
if (email) filedata[findindex].email = email;

writefile(filedata);

    const userid=req.params.id
    const filedata=readfile();
    const findindex=filedata.findIndex((elem)=>{
        return elem.id==userid
    })
    if(findindex===-1){
        return res.json({"message":"user id not found"})
    }
         filedata[findindex].age = age;
          writefile(filedata);



            return res.json({"message":"user edit successfully"})

    
})
app.delete("/users/:id",(req,res)=>{
    const userid=req.params.id
    const filedata=readfile();
    const findindex=filedata.findIndex((elem)=>{
        return elem.id==userid
    })
    if(findindex===-1){
        return res.json({"message":"user id not found"})
    }
filedata.splice(findindex, 1);
writefile(filedata);


            return res.json({"message":"user delete successfully"})

    
})
app.get("/users",(req,res)=>{
    const filedata=readfile();
    

            return res.json(filedata)

    
})

app.get("/users/getbyname",(req,res)=>{
    const {name}=req.query
    const filedata=readfile()
    const userfind=filedata.find((elem)=>{
      return  elem.name===name
    })
     if (!userfind) {
    return res.json({ message: "user not found" });
  }

  return res.json(userfind);


})
app.get("/users/filterage",(req,res)=>{
    const {age}=req.query
    const filedata=readfile()
    const usersage=filedata.filter((elem)=>{
       return elem.age>=age
    })
if (usersage.length === 0) {
    return res.json({ message: "user not found" });
  }

      return res.json(usersage);
})
app.get("/users/:id",(req,res)=>{
    const userid=req.params.id
    const filedata=readfile();
    const findindex=filedata.findIndex((elem)=>{
        return elem.id==userid
    })
    if(findindex===-1){
        return res.json({"message":"user  not found"})
    }
    

            return res.json(filedata[findindex])

    
})