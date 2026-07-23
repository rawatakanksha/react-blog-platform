import {useEffect, useState } from 'react'
import './App.css'
import Card from './Card'
import Home from './Components/Home'
import About from './Components/About'
import Dashbord from './Components/Dashbord'
import axios from 'axios'
import { useContext } from 'react'


import jsonServerProvider from 'ra-data-json-server';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import ErrorPage from './Components/ErrorPage'
import NavBar from './Components/NavBar' 
import SingleData from './Components/SingleData'
import SignIn from './Components/SignIn'
import Product from './Components/Pagination/Product'
import Display from './Components/Pagination/Display'
import { useSelector } from "react-redux";


const router=createBrowserRouter(
  [
    {
      path:'/',
      element:<div className='w-screen'
      >
        <NavBar/>
        <Home/>
       </div>,
       errorElement:<ErrorPage/>
       
    },
    {
      path:'/about',
      element:<div>
        <NavBar/>
        <About/>
      </div>,
      errorElement:<ErrorPage/>
    },
    {
      path:'/dashboard',
      element:<div>
        <NavBar/>
        <Dashbord/>
      </div>,
      errorElement:<ErrorPage/>
    },
    {
      path:`/:userId`,
      element:<div>
        <NavBar/>
        <SingleData />
      </div>
    },
    {
      path:'/products',
      element:<div>
       <NavBar/>
       <Display/>
      </div>
    },
    {
      path:'/signIn',
      element:<div>
        <NavBar/>
        <SignIn/>
      </div>
    }
   
  ]
)

const dataProvider = jsonServerProvider
 (
'https://jsonplaceholder.typicode.com'
 );
function App() {
  
      const darkMode = useSelector((state) => state.theme.darkMode);
      console.log("DARRRRKKK",darkMode)
      root.classList.remove('dark');

      useEffect(()=>{
        console.log("useeeeEffect",darkMode)
        const  root=document.documentElement;
        if(darkMode){
          root.classList.add('dark');
          root.classList.remove('light');
        }
        else{
          root.classList.remove('dark');
          root.classList.add('light');
        }
        return () => {
          root.classList.remove('dark'); 
      };
      },[darkMode])
  
    return (
    <>
    
      <RouterProvider router={router}/>   
    </>
  )
}


export default App
