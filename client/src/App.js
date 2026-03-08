import React,{useState,useEffect} from "react";
import axios from "axios";
function App(){
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  //fetch todo
  useEffect(()=>{
    fetchTodos();
  },[]);
  const fetchTodos = ()=>{
    axios.get("http://localhost:3001/todos")
    .then(res => setTodos(res.data))
    .catch(err => console.log(err));
  }
  //add todo
  const addTodo = () =>{
    axios.post("http://localhost:3001/add",{title})
    .then(()=>{
      fetchTodos();
      setTitle("");
    });

  };
  //delete
  const deleteTodo = (id) =>{
    axios.delete(`http://localhost:3001/delete/${id}`)
    .then(()=>fetchTodos());
  };
  //update
  const updateTodo=(id)=>{
    const newTitle = prompt("enter  new task: ")
    axios.put(`http://localhost:3001/update/${id}`,{title : newTitle})
    .then(()=> fetchTodos());
  };
  return(
    <div style={{textAlign: "center",marginTop:"50px", fontFamily:"Georgia, serif"}}>
      <h1>TODO APP(CRUD)</h1>
      <input value={title} onChange={(e)=>setTitle(e.target.value)}
      placeholder="Enter Task"/>
      <button onClick={addTodo}>Add Task</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={()=>updateTodo(todo.id)}>Edit Task</button>
            <button onClick={()=>deleteTodo(todo.id)}>Delete Task</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;