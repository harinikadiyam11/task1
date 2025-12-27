
import './App.css';
import { useState } from 'react';
import { useTodo } from './todoProvider';
import {Routes,Route,Link } from 'react-router-dom';

function Home() {
  const [text,SetText]=useState("");
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  
  const submitHandler=(e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    addTodo(text);
    SetText("");
  };

  return (
    <div style={{padding:"20px"}}>
      <h3>ToDo List</h3>
      <form onSubmit={submitHandler}>
        <label>Entertask</label> 

        <br/>
        <input 
        type="text"
        value={text}
        onChange={(e)=>SetText(e.target.value)}
        />
        <br/>
        <button >Add</button>
        </form>
        <ul>
        {todos.map((todo) => (
          <li key={todo.id} >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>
              {todo.text}
            </span>
                 <button  onClick={()=>deleteTodo(todo.id)}>X</button>
            </li>
        ))
          }
        </ul>
   </div>
  );
}
function About(){
  return <h3 style={{padding:"20px"}}>simple React TODOAPP</h3>
}
export default function App() {

  return(
    <>
    <nav style={{ padding: "10px",background:"black"}}>
      <Link to="/" style={{ color: "white",marginRight: "10px"}}>Home</Link>
           <Link to="about" style={{color:"white"}}>About</Link>
           </nav>
           <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/about" element={<About />}/>
</Routes>
</>
  );
}