const express=require("express")
const app=express();
app.get("/",(req,res)=>{

res.send("from fourth program");
});

app.listen(2000,()=>{
console.log("Hello world from program4x");
});

