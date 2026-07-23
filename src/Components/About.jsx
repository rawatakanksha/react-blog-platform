import React from 'react'

import robot from'../assets/robot.jpg'
import hand from '../assets/hand.jpg'
import pic1 from '../assets/pc1.jpg'
import pic2 from '../assets/pc-2.jpg'
import pic3 from '../assets/pc3.jpg'


const word="with gsap"
function About() {
  const images=[pic1, pic2, pic3]
  return (
    <>
    <div className='bg-fixed bg-center bg-cover w-screen' style={{backgroundImage:`url(${pic1})`}}>
     <div className='h-[500px] bg-opacity-75 flex justify-center pt-[80px]  '>
      
      <div className='flex flex-wrap justify-evenly'>
      
        <div className='mt-10  h-80 rounded-lg z-50 shadow-lg text-cyan-50'>
        <h1 className='font-bold text-5xl text-center'>About us</h1>
          <p className='w-96 p-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus porro odio pariatur quos impedit cumque quam veritatis quae unde quibusdam ea, mollitia illo dolores eaque? Molestias pariatur iure totam dolorem.</p>
        </div>
        
      </div>
      
     </div>
    </div>

    <div className='w-screen h-[400px] flex flex-wrap justify-center text-center bg-black border'>
      <div className='  mt-2 mb-2 shadow-lg shadow-blue-600 z-50 rounded-lg bg-cover border  '  style={{backgroundImage:`url(${pic3})`}} >
      <h2 className='font-bold text-3xl pt-8 pb-2 text-cyan-50' >Vision</h2>
      
      <div className='w-96 text-cyan-50'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque velit reiciendis laborum nesciunt ut impedit! Tenetur repellendus, quod amet quaerat placeat consequatur omnis aspernatur cupiditate est, repellat consectetur deserunt dolorem.
        Recusandae, delectus? A vitae ea atque sit sapiente doloribus error nobis laborum explicabo aliquam, aut molestias voluptate inventore quae itaque? Alias voluptate dolorem hic reiciendis autem a aliquam nam aperiam.
        Perspiciatis asperiores, ut aut rerum quod pariatur recusandae adipisci sequi libero non sint quam laboriosam ipsam iure illo nisi  .</div>
      </div>
  
      </div>
      
    <div className='bg-fixed bg-center bg-cover w-screen' style={{backgroundImage:`url(${pic2})`}}>
     <div className='h-[500px] bg-opacity-75 flex justify-center pt-[80px]'>
      
     </div>
    </div>
    {/* <div className='mt-[10vh] min-h-screen'>
      <div className='ml-[10vw]'>
        <h1 className='m-0 mt-[10px] text-[5vw] leading-[5vw] uppercase'>About</h1>
        <h1 className='m-0 mt-[10px] text-[5vw] leading-[5vw] uppercase'>US</h1>
        <div>
          <p>
            {
              word.split("").map((letter,i)=>{
                return <span key={`l_${i}`}>{letter}</span>
              })
            }
          </p>
        </div>
      </div>
      <div className='flex w-full justify-center relative mt-[5vh]'>
        {
          images.map((image,i)=>{
            return <div key={`i_${i}`} className={`absolute
              ${i === 0 ? "h-[60vh] w-[50vh] z-[1]" : ""}
                ${i === 1 ? "left-[55vw] top-[15vh] h-[40vh] w-[30vh] z-[2]" : ""}
                ${i === 2 ? "left-[27.5vw] top-[40vh] h-[25vh] w-[20vh] z-[3]" : ""}
              
              ` }>
              <Image src={image}
              placeholder="blur"
              alt="image"
              fill
              className="object-cover"
              />
            </div>
          })
        }

      </div>
    </div> */}


    </>
  )
}

export default About