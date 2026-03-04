import { useState } from "react"

export default function Counter() {
    const design = {
        border: "2px solid aqua",
        borderRadius: "12px",
        paddingBottom: "20px",
        marginTop: "50px"
    }
    const [x, yFn] = useState(0);
    // const add = () => {
    //     yFn(x + 1);
    // }
    return (
        <div style={design}>
            <h1>Count : {x}</h1>
            <button onClick={() => yFn(x + 1)}>ADD Count</button>
        </div>
    )
}