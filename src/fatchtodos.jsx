import { useEffect, useState } from "react"
import TodoCard from './todosComponent'

export default function gettodos() {
    const [todos, setTodos] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users/1/todos").then(res => res.json())
            .then(data => setTodos(data))
    }, [])
    return (
        <div className="cmnDesign">
            <h1>ALL Todos Are Here</h1>
            <p>Total ToDos : {todos.length}</p>
            <div className="cardContainer">
                {
                    todos.map(eachTodos => <TodoCard key={eachTodos.id} todoProp={eachTodos}></TodoCard>)
                }
            </div>
        </div>
    )
}