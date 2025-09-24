import { useEffect, useState } from 'react'
import Todo from './Todo';
import axios from "axios";
import './App.css'

function App() {
  const [list, setList] = useState([]);
  const [load, setLoad] = useState(true);
  const [editingTodo, setEditingTodo] = useState(null);

   const getList = async() => {
      try{
        const result = await axios.get("http://localhost:3000/post")
        setList(result.data)
        setLoad(false)
      }catch(error){
        console.error(error.message)
        setLoad(false)
      }
    } 

  useEffect(() => {
    getList();
  },[])

  async function handleDelete(id){
    try{
      await axios.delete(`http://localhost:3000/post/${id}`)
      alert("Todo deleted successfully!");
      getList();
    }catch(error){
      console.error(error.message);
      alert("Failed to delete todo");
    }
  }

  function enableEdit(items) {
    setEditingTodo(items); // pass full todo object to Todo form
  }

  return (
    <>
    <Todo  
    getList = {getList}
    editingTodo={editingTodo}
    cancelEdit={() => setEditingTodo(null)} 
    />
    <h1>To do List</h1>
    <table border="20">
      <tr>
        <th>Id</th>
        <th>Title</th>
        <th>Description</th>
      </tr>
      {list.map((items) => (
        <tr key = {items.id}>
            <td>{items.id}</td>
            <td>{items.title}</td>
            <td>{items.description}</td>
            <td>
              <button onClick={() => enableEdit(items)}>Edit</button>
              <button onClick={() => handleDelete(items.id)}>Delete</button>
            </td>
        </tr>
      ))}
    </table>
    </>
  )
}

export default App
