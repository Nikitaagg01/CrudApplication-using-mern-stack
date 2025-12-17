const express=require("express");//server or rest apis bnane k liye
const mongoose=require("mongoose");//db connect k liye
const cors=require("cors");//frontend backend connection allow krne k liye --> best for security

const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/crudDB").then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.get("/",(req,res)=>{
  res.send("API Running...");
});

app.listen(5000,()=>{
  console.log("Server started on port 5000");
})

app.use("/students",require("./routes/studentRoutes"));