import React from 'react'
import '/Apps.jsx'
import { useState} from 'react'


const App = props => {
  //const[state,setState]=useState(value)
  const[state,setState]=useState(0)
  return (
    <div>
      <h1>{state}</h1>
      <button onClick= {()=>setState(state+1)}>Increase</button>
       <button onClick= {()=>setState (state-1)}>Decrease</button>
       <button onClick= {()=>setState (0)}>Reset</button>
       

    </div>
  )
}



export default App
