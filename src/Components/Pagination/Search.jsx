import { Container } from 'postcss'
import React, { useState } from 'react'

function Search({onChangeCallback}) {

  const[value, setValue]=useState("")

    const handleInputChange=(e)=>{
      const inputValue=e.target.value;
      setValue(inputValue)

      console.log("jsdfjdsf ", inputValue);
      onChangeCallback && onChangeCallback(inputValue)
      
    } 
    
  return (
   

    <div className='flex flex-col align-middle justify-center text-center w-screen p-2'>
       <h1 className='text-4xl pb-2'>Products</h1>
       <form onSubmit={e => e.preventDefault()}>
        <input type='text'
         placeholder='   Search Here By Title' 
         className='w-3/4 h-8 text-slate-700 text-lg rounded-lg shadow-md shadow-blue-500 z-10 '
         value={value}
         onChange={handleInputChange}>
        
        </input>
       
       </form>
      
    </div>
    
  )
}

export default Search