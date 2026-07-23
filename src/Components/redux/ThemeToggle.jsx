import React, { useEffect } from 'react'
import { useDispatch ,useSelector} from 'react-redux'
import {toggleTheme} from '../features/theme/themeSlice'
// import { lightTheme,darkTheme } from '../features/theme/theme'
function ThemeToggle() {
  const darkMode=useSelector((state)=>state.theme.darkMode)
  console.log("darkkk", darkMode)
  const dispatch=useDispatch();
  // const theme = darkMode ? darkTheme : lightTheme;
  // useEffect(()=>{
  //   const  root=document.documentElement;
  //   if(darkMode){
  //     root.classList.add('dark');
  //   }
  //   else{
  //     root.classList.remove('dark');
  //   }
  // },[darkMode])
  return (
    <>
   
    {/* <h1>{darkMode?'Light':'Dark'}</h1> */}
    <button onClick={() => dispatch(toggleTheme()) }
     className=" border-none rounded  dark:hover:text-blue-500
     w-14
     "
     
    // className='w-20 bg-black border'
    >  {darkMode ? 'Light' : 'Dark'} </button>


 
   </>)
  }
  

export default ThemeToggle