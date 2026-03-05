
// fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json())

import { use } from "react"
import UserPost from './postComponent'

// .then(data => console.log(data))
export default function getUserData({ fetchProp }) {
    const getFetch = use(fetchProp);
    // console.log(getFetch);
    return (
        <div className="cmnDesign">
            <h1>All User Post Here</h1>
            <h4>The Number Of User Post: {getFetch.length}</h4>
            <div className="cardContainer">
                {
                    getFetch.map(eachPost =>
                        <UserPost key={eachPost.id} postProp={eachPost}></UserPost>
                    )
                }
            </div>
        </div>
    )
}