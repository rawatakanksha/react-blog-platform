import React, { useEffect, useState } from "react";
import { Chart } from "react-google-charts";

// const userData = [
//   {
//     Username: "user1",
//     role: "frontend",
//     id: "1",
//     status: "online",
//   },
//   {
//     username: "user2",
//     role: "backend",
//     id: "2",
//     status: "offline",
//   },
//   {
//     username: "user3",
//     role: "backend",
//     id: "3",
//     status: "online",
//   },
//   {
//     username: "user4",
//     role: "backend",
//     id: "4",
//     status: "online",
//   },

//   {
//     username: "user5",
//     role: "frontend",
//     id: "5",
//     status: "online",
//   },
//   {
//     username: "user6",
//     role: "backend",
//     id: "",
//     status: "offline",
//   },


// ];

export const options = {
  title: "Male Female Ratio",
  pieHole: 0.4,
  is3D: false,
};

export function ReactCharts() {
    const [onlinePeople, setOnlinePeople] = useState(0);
    const [offlinePeople, setOfflinePeople] = useState(0);
    const[users, setUsers]=useState([])
  
  useEffect(() => {
    // Api call
    // Method - Small Algorithm // 
    async function getData(){
   await fetch('https://dummyjson.com/users')
    .then((response)=>response.json())
    .then((res)=>{setUsers(res.users)
      
    })
    }
    getData()
  }, []);

    const user= users.map((obj)=>obj.gender);

    console.log("apii",user)
  
    useEffect(()=>{
    let countOn=0;
    let countOff=0;
   for(let i=0;i<user.length;i++){
   if(user[i]==='female'){
    console.log('onlinneee',user[i])
    countOn++;
    // console.log('count',counton)
    setOnlinePeople(countOn)
   }
   else if(user[i]==='male'){
    countOff++;
    setOfflinePeople(countOff)
    console.log('offlinee')
   
   }
   }
    console.log(user)
  });
 

  const data = [
    ["Status", "People"],
    ["female", onlinePeople],
    ["male", offlinePeople],
  ];

  return (
    <Chart
      chartType="PieChart"
      width="100%"
      height="400px"
      data={data}
      options={options}
    />
  );
}
