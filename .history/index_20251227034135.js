                                             //Assignment 4
// 1. Event Loop

// Runs async code.

// Checks if call stack is empty.

// Executes callbacks when ready.

// Makes Node.js fast with single thread.

// 2. libuv

// Low-level library for Node.js.

// Manages event loop & async tasks.

// Handles files, network, and thread pool.

// 3. Async Handling

//  sends task to libuv.

// Runs in background.

// Callback goes to queue when done.

// Event loop executes it when stack is free.

// 4. Call Stack vs Event Queue vs Event Loop

// Call Stack: sync code.

// Event Queue: ready callbacks.

// Event Loop: moves them to stack.

// 5️. Thread Pool

// Handles heavy tasks.

// Part of libuv.

// Default: 4 threads.

// Change with UV_THREADPOOL_SIZE.

// 6️.Blocking vs Non-Blocking

// Blocking: stops everything.

// Non-blocking: allows other tasks.

// Node.js prefers non-blocking.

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

app.patch("/users/:id",(req,res)=>{
    const { name, age, email } = req.body;


    const userid=req.params.id
    const filedata=readfile();
    const findindex=filedata.findIndex((elem)=>{
        return elem.id==userid
    })
    if(findindex===-1){
        return res.json({"message":"user id not found"})
    }

if (name) filedata[findindex].name = name;
if (age) filedata[findindex].age = age;
if (email) filedata[findindex].email = email;
          writefile(filedata);



            return res.json({"message":"user edit successfully"})

    
})
app.delete("/users{/:id}",(req,res)=>{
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
app.get("/users/filterage", (req, res) => {
  const minAge = Number(req.query.age);
  const filedata = readfile();

  const usersage = filedata.filter(elem => Number(elem.age) >= minAge);

  if (usersage.length === 0) {
    return res.json({ message: "no users found" });
  }

  return res.json(usersage);
});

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
app.listen(3000,()=>{
    console.log("start")
})

