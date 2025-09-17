
import { Suspense } from 'react'
import './App.css'
import Users from './assets/Users'
const fetchUsers = fetch('https://openapi.programming-hero.com/api/plants')
.then(res => res.json())

function App() {
  
  return (
    <>
      <h1>react core concept</h1>
      <Suspense fallback={<h1>loading...</h1>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
    </>
  )
}

export default App
