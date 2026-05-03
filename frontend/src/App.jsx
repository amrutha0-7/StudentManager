import {useState} from 'react';
import {StudentList} from './studentList'
import './App.css'
import axios from 'axios'
const App = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [course,setCourse] = useState("");

  const [data,setData] = useState([]);

  const [updatedData , setUpdatedData] = useState(null)

  async function handleSubmit(e)
  {
    e.preventDefault();
    if(updatedData){
      const res=await axios.put(`http://localhost:7777/students/${updatedData._id}`,{
        name,email,course
      })
      console.log(res.data)

      setUpdatedData(null)
    }
    else{
      e.preventDefault()
    const res=await axios.post('http://localhost:7777/students',{
      name,email,course
    })
    console.log(res.data);
    console.log("Form submitted")
  }
  setName("")
  setEmail("")
  setCourse("")

  const res = await axios.get('http://localhost:7777/students/')
  setData(res.data);

  }

  async function handleClick(e)
  {
    e.preventDefault();
    const res = await axios.get('http://localhost:7777/students/')
    setData(res.data);
    console.log(res.data);
  }

  async function handleUpdate(student)
  {
    setUpdatedData(student)
    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
    
  }

  async function handleDelete(student)
  {
    const std= await axios.delete(`http://localhost:7777/students/${student._id}`)
    console.log(std.data)
      const res = await axios.get('http://localhost:7777/students/')
  setData(res.data);

  }
  return (
    <form onSubmit={(e)=>{handleSubmit(e)}}>
      <input placeholder="name" onChange={(e)=>{setName(e.target.value)}} type="text" value={name || ""}></input>

      <input placeholder="email" onChange={(e)=>{setEmail(e.target.value)}} type="email" value={email || ""}></input>

      <input placeholder="course" onChange={(e)=>{setCourse(e.target.value)}} type="text" value={course || ""}></input>

      <button type="submit">
        {updatedData ? "Update Student" : "Add Student"}
      </button>

      <br />

      <button type="button" onClick={handleClick}>
        Show all
      </button>
      
      <StudentList data={data} onUpdate={handleUpdate} onDelete={handleDelete}/>
    </form>
  )
}

export default App