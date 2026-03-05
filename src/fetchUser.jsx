import { useEffect, useState } from "react"
import UserComponent from "./UserComponent"

export default function fetchUser() {
    const [users, setUser] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUser(data))
    }, [])
    return (
        <div className="cmnDesign">
            <h1>Full User Details</h1>
            <h4>Total Number Of User : {users.length}</h4>
            <div className="cardContainer">
                {users.map(eachUser => <UserComponent key={eachUser.id} userProp={eachUser}></UserComponent>)}
            </div>
        </div>
    )
}