// import React from 'react'
import { useState } from "react"
import "./App.css"
import Card from "./components/card/Card"
import Context from "./components/card/Context"

const App = () => {

  const [count, setCount] = useState(0);

  return (
    <>
      <Context.Provider value ={{count, setCount}}>
        
      <div className="container-full">  
        <h1>{count}</h1>
        <div className="container-main">
          
            <Card name ="Noor Basha" email ="noor@example.com" btnName ="Btn1" />
            <Card name ="Anup Thapa" email ="anupthapa@example.com" btnName ="Btn2" />
            <Card name ="Jeba Beolin" email ="jeba@example.com" btnName ="Btn3" />    
        </div>          
      </div>
      </Context.Provider>
    </>
    
  )
}

export default App