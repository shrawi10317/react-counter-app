import React from 'react'
import { useState } from 'react'

const App = () => {

  const [Count, setCount]=useState(0)

  function incCount(){
    setCount(Count+1)
  }
   function decCount(){
    setCount(Count-1)
  }

  
  return (
    <div className="parent">
      <input type="text" value={Count} readOnly/>

      <div className="btn">
        <button onClick={()=>{
       incCount()
      }}>Increase</button>

        <button onClick={()=>{
       decCount()
      }}>Decrease</button>
      
      </div>
       
    </div>
  )
}

export default App