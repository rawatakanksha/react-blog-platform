{/*import React, { useEffect } from 'react'

function Footer({range,setPage,page,slice}) {
  useEffect(()=>{
    if(slice.length<1 && page !==1){
        setPage(page-1)
    }
  },[slice,page,setPage]);

  return (
    <div className='bg-slate-300 px-2 py-0 w-full font-medium text-left text-[16px] text-slate-950 rounded-b-2xl flex, items-center justify-center'>
        {range.map((el,index)=>(
           <button key={index}
           className='border-none px-[7px] py-[14px] rounded-lg '>{el}</button> 
        ))}
    </div>
  )
}

export default Footer}*/}

import React, { useState,useEffect } from 'react'
import Product from './Product';
import Pagination from './Pagination';
import Search from'./Search'

function Display() {

  const[productData,setProductData]=useState([]);
  const[currentPage,setCurrentPage]=useState(1);
  const[postPerPage,setPostPerPage]=useState(4);
  const [filteredUser,setfilteredUser]=useState([]);
  const [searchActive, setSearchActive]=useState(false)
  useEffect(()=>{
    async function getData(){
   await fetch('https://dummyjson.com/products')
    .then((res)=>res.json())
    .then((data)=>{
        console.log('fetchhhhhhh',data.products);
        setProductData(data.products||[])    
        setfilteredUser(data.products|| []) 
        console.log("ddfdsfsdfdsf", filteredUser);
        // isLoading=false;  
    }

)}
getData()

    // console.log(respond)
 },[])


 const filterItems=(searchTerm)=>{
  if(searchTerm.trim()===''){
    setfilteredUser(productData);
    setSearchActive(false);
  }
  else{
  const filterItem=productData.filter((prod)=>
  prod.title.toLowerCase().includes(searchTerm)

  )
  setfilteredUser(filterItem)
  setSearchActive(true)
  console.log("filterrr",filterItem)
 }
}

 

 const lastPostIndex=currentPage* postPerPage;
 const firstPostIndex=lastPostIndex-postPerPage;
 const currentPosts=filteredUser.slice(firstPostIndex,lastPostIndex)
  return (
    <div className=' w-screen'>
     <div className='pt-20'>
      <Search onChangeCallback={filterItems}
      />
      
      <Product productData={currentPosts}/>
      
      <Pagination totalPosts={filteredUser.length}
                  postPerPage={postPerPage}
                  setCurrentPage={setCurrentPage}
                  currentPage={currentPage}
      />
      
     </div>
    </div>
  )
} 

export default Display
