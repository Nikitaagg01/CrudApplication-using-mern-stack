import { useState,useEffect } from 'react'
import './App.css'
import axios from "axios";

function App() {
  
const [students ,setStudents]=useState([]);
const [name,setName]=useState("");
const [email,setEmail]=useState("");
const[age,setAge]=useState("");

useEffect(()=>{
  fetchStudents();
},[]
);
// frontend rest apis
const fetchStudents=async()=>{
  const res=await axios.get("http://localhost:5000/students");
  setStudents(res.data);
}

const addStudent=async()=>{
  await axios.post("http://localhost:5000/students/add",{
    name,email,age
  });
  fetchStudents();
};

const deleteStudent=async(id)=>{
  await axios.delete(`http://localhost:5000/students/delete/${id}`);

  fetchStudents();
};


  return (
   <div className='app'>
    <h2>Student CRUD App</h2>
<div className='form'>
    <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
    <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
     <input placeholder="Age" onChange={e=>setAge(e.target.value)}/>

     <button onClick={addStudent}>Add</button></div>
<div className="list">
  {students.map(s=>(
    <div className='card' key={s._id}>
      {s.name}-{s.email}-{s.age}
      <div className='actions'>
      <butoon onClick={()=> deleteStudent(s._id)}>Delete</butoon>
      </div>
      </div>
  ))}
</div>
   </div>
  );
}

export default App
