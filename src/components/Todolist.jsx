import { useState } from 'react'
import TodoTable from './TodoTable';


function Todolist() {
  const [todo, setTodo] = useState({description: '', date:''});
  const [todos, setTodos] = useState([]);

  const inputChanged = (event) => {
    setTodo({...todo,[event.target.name]:event.target.value});
  }

  const addTodo = () => {
    setTodos([...todos,todo]);
    setTodo({description: '', date:''});
  }

  const deleteTodo = (row) => {
    //console.log("Delete row: "+row)
    setTodos(todos.filter((todo,index)=>index!==row));
  }

  return (
    <>
      <input name="description" placeholder='Description' value={todo.description} onChange={inputChanged}/>
      <input name='date' placeholder='Date' value={todo.date} onChange={inputChanged}/>
      <button onClick={addTodo}>Add</button>
      <TodoTable todos={todos} deleteTodo={deleteTodo} />
      
    </>
  )
}

export default Todolist
