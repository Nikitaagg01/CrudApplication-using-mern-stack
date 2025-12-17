//rest APIS hai ye backend or frotend k bich me rule based communication k liye
const express=require("express");
const Student=require("../models/Student");

const router=express.Router();

router.post("/add",async(req,res)=>{
  const student=new Student(req.body);
  await student.save();
  res.json(Student);
});

router.get("/",async(req,res)=>{
  const students=await Student.find();
  res.json(students);
});

router.put("/update/:id",async(req,res)=>{
  const student=await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(student);
});

router.delete("/delete/:id",async(req,res)=>{
  await Student.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted Successfully"});
});

module.exports=router;