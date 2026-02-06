import React from 'react'
import { useState } from 'react'
function App(){
const [isLoggedIn,setIsLoggedIn]=useState(false)
  return (
    <div>
      <h1>{(isLoggedIn) ? 'Login' : 'Logout'}</h1>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle
      </button>
    </div>
  )
}


export default apps
