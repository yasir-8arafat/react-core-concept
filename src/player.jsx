import { useState } from "react"

export default function Player() {
    const design = {
        paddingBottom: "24px",
        border: "2px solid aqua",
        borderRadius: "12px",
        marginTop: "20px"
    }
    const [run, Score] = useState(0);
    const [six, sixCount] = useState(0);
    const [Four, FourCount] = useState(0);
    return (
        <div style={design}>
            <h3>BatsMan : Tamim Iqlal</h3>
            <p>Number Of Four : {Four}</p>
            <p>Number Of SIX : {six}</p>
            {
                run >= 50 && alert("Congrates!! You Score **50**")
            }
            <p>Total Score : {run} </p>
            <button onClick={() => Score(run + 1)}>Single</button>
            <button onClick={() => { Score(run + 6); sixCount(six + 1) }}>SIX</button>
            <button onClick={() => { Score(run + 4); FourCount(Four + 1) }}>FOUR</button>
            <button onClick={() => { alert("You Are OUT"); Score(0); FourCount(0); sixCount(0) }}>OUT</button>
        </div>
    )
}