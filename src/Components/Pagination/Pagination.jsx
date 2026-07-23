import React from "react";
import { useState, useEffect } from "react";

function Pagination({ totalPosts, postPerPage, setCurrentPage, currentPage }) {
  //     const[tableRange,setTableRange]=useState([]);
  //     const [slice,setSlice]=useState([])

  //     const calculateRange=(data,rowsPerPage)=>{
  //         const range=[];
  //         const num=Math.ceil(data.length/rowsPerPage)

  //         for(let i=1;i<=num;i++){
  //             range.push(i);
  //         }
  //         return range;
  //     }

  //     const sliceData=(data,page,rowsPerPage)=>{
  //         return data.slice((page-1)*rowsPerPage, page*rowsPerPage)
  //     }

  //     useEffect(()=>{
  //      const range= calculateRange(data,rowsPerPage);
  //      setTableRange(range)

  //      const slice=sliceData(data, page, rowsPerPage);
  //      setSlice(slice)
  //     },[data,page,rowsPerPage]);
  //     return (
  //         {slice, range:tableRange}
  //       )
  // }
  let pages=[];
  for(let i=1;i<=Math.ceil(totalPosts/postPerPage);i++){
    pages.push(i);
    console.log("arrrayyyy",pages)
  }

  return <div className="flex justify-center"> 
    {
        pages.map((page,index)=>{
            return(
                <div className="w-9 h-7 justify-evenly items-center content-center
                pb-5
                ">  
                    <button
                    key={index}
                    onClick={()=>setCurrentPage(page)
                    }
                    className="  border w-7 rounded-lg z-10 shadow-md shadow-blue-500 hover:bg-blue-400 hover:-translate-x-1 hover:-translate-y-1"
                    >{page}</button>
                </div>

            )
        })
    } </div>;
}

export default Pagination;
