function TodoTable(props){
    return (
        <>
            <table style={{width:'100%'}}>
                <tbody>
                {
                    props.todos.map((todo,index)=>
                    <tr key={index}><td>{todo.description}</td><td>{todo.date}</td><td><button onClick={()=>props.deleteTodo(index)}>Delete</button></td></tr>
                    )
                }
                </tbody>
            </table>
        </>
    )
}

export default TodoTable