
import { Suspense } from 'react'
import './App.css'
import Users from './assets/Users'
import Post from './component/Posts'
const fetchUsers = fetch('https://openapi.programming-hero.com/api/plants')
.then(res => res.json())

const fetchPost = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json();
}

function App() {
  const postPromise = fetchPost();
  return (
    <>
      <h1>react core concept</h1>
      <Suspense fallback={<h1>post load...</h1>}>
        <Post postPromise={postPromise}></Post>
      </Suspense>
      <Suspense fallback={<h1>loading...</h1>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
    </>
  )
}

export default App
