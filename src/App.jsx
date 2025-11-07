import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Form from './Components/Form'
import ListGroup from './Components/ListGroup'

const App = () => {


  const [theme , setTheme] = useState()

  const switchTheme = () => {
    if(theme){
      setTheme(false)
    }else{
      setTheme(true)
    }
  }

  return (
    <>
     <Navbar switchTheme = {switchTheme} theme={theme} />
<div className={theme ? " bg-gray-500 text-white" : " placeholder:text-gray-700"}>


      <div className= 'md:flex' >
        
         <Form/>      
         

         <ListGroup/> 

      </div>
</div>
    </>
  )
}

export default App
