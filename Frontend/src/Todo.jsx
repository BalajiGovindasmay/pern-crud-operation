import axios from "axios";
import React, { useState,useEffect } from "react";

function Todo({getList, editingTodo, cancelEdit}){
    const [userInput, setUserInput] = useState({
        title:"",
        description:""
    })
    useEffect(() => {
        if (editingTodo) {
        setUserInput({
            title: editingTodo.title,
            description: editingTodo.description,
        });
        } else {
        setUserInput({ title: "", description: "" });
        }
    }, [editingTodo]);
    function handleInput(event){
        const {name, value} = event.target;
        setUserInput((prev) => ({
          ...prev,
          [name]:value
        }))
    }
    async function handleSubmit(event) {
        event.preventDefault();
         await axios.post("http://localhost:3000/post", userInput)
         alert("Todo added successfully!");
    }
    async function handleUpdate(event) {
    event.preventDefault();
    try {
      await axios.put(`http://localhost:3000/post/${editingTodo.id}`,userInput);
      alert("Todo updated successfully!");
      setUserInput({ title: "", description: "" });
      cancelEdit();
      getList();
    } catch (error) {
      console.error(error.message);
    }
  }
    return(<div>
       <form onSubmit={editingTodo ? handleUpdate : handleSubmit}>
            <input type="text" name = "title" onChange = {handleInput} placeholder="Type title" value={userInput.title} />
            <input type="text" name = "description" onChange = {handleInput} placeholder="Type description" value={userInput.description} />
            <button type="submit">{editingTodo ? "Update" : "Submit"}</button>
            {editingTodo && (<button type="button" onClick={cancelEdit}>Cancel</button>)}
        </form>
    </div>)
}

export default Todo;