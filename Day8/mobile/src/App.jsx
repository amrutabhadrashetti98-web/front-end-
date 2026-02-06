import React from 'react'
import Top from './components/Top'
import Middel from './components/Middle'
import Bottom from './components/Bottom'
import Login from './components/Login'
import { useState } from 'react'
function App() {
  const[state,setState]=useState(false)
  return (
    <div>
      <Top state={state} statefunction={setState}/>
      {state?<Login/>:<div>
      <Middel/>
      <Bottom/></div>}
     
    </div>
  )
}

export default App