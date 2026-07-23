import React, { useEffect } from 'react'
import image from '../assets/pc4.jpg'
import {Chart} from 'react-google-charts'
import { ReactCharts } from './ReactCharts'
function Dashbord() {


  // const userData=[
  //   {
  //   'Username':'user1',
  //   'role':'front end',
  //   'id':'1',
  //   'status':'online'
  // },
  // {
  //   'username':'user2',
  //   'role':'backend',
  //   'id':'2',
  //   'status':'offline'
  // }]
  // const dataOld = [
  //   ["Major", "Degrees"]  ,
  //   ["status", 'online'],
  //   ["status", 'offline'],
   
  // ];
  useEffect(() => {

    // // let user = [['status', 'value']]
    // let arr = [];
    // userData.forEach((val, index) => {
    //   arr.push([])
    // })
    

    // const user= userData.map((obj)=>obj.status);
    // console.log("user",user);          
  },[])

  
  return (  
    <>
   
    <div className='bg-cover bg-fixed bg-center h-screen w-screen flex items-center justify-center' style={{backgroundImage:`url(${image})`}}>
      <div className=' flex justify-center pt-28 w-[500px] '>
    <ReactCharts />
    </div>
    </div>
    </>
  )
}

export default Dashbord