
import './App.css'
import Counter from './count'
import RunScore from './player'

function App() {
  function handleClidked1() {
    alert("Jooy Bangla")
  }
  const haldleBtn3 = () => {
    alert("btn 3 is clicked");
  }
  const addFive = (num) => {
    alert(num + 5);
  }
  return (
    <>
      <h1>Vite + React</h1>
      <button onClick={handleClidked1}>Clicked - 1</button>
      <button onClick={function handleBtn2() {
        alert("Joy banga bolto - 2")
      }}>Clicked-2</button>
      <button onClick={haldleBtn3}>Btn - 3</button>
      <button onClick={() => {
        alert("clicked - 4")
      }}>Clicked - 4 Done</button>
      <button onClick={() => addFive(15)}>Add 5</button>
      <Counter></Counter>
      <RunScore></RunScore>
    </>
  )
}

export default App
