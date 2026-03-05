
import './App.css'
import Counter from './count'
import RunScore from './player'
import UserData from './fatching'
import { Suspense } from 'react';
import UserCmnt from './fatchCmnt'
import UserTodos from './fatchtodos'
import UserPhoto from './fatchPhoto'
import MainUser from './fetchUser'


// const fetchUser = fetch("https://jsonplaceholder.typicode.com/users/1/posts").then(res => res.json());
const fetchUser = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1/posts");
  return res.json();
}
// const fetchCmnt = fetch("https://jsonplaceholder.typicode.com/posts/1/comments").then(res => res.json());
const fetchCmnt = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
  return res.json();
}

const fetchUserPhoto = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/albums/1/photos");
  return res.json()
}

function App() {
  const callFatchCmnt = fetchCmnt();
  const callFetchUser = fetchUser();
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
      <Suspense fallback={<h4>Loading...</h4>}>
        <UserData fetchProp={callFetchUser}></UserData>
      </Suspense>
      <Suspense fallback={<h4>Loading...</h4>}>
        <UserCmnt cmntProp={callFatchCmnt}></UserCmnt>
      </Suspense>
      <UserTodos></UserTodos>
      <Suspense fallback={<h4>Loading...</h4>}>
        <UserPhoto photFetchProp={fetchUserPhoto()}></UserPhoto>
      </Suspense>
      <MainUser></MainUser>
    </>
  )
}

export default App
