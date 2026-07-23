import React from 'react'
import image from '../assets/pexels-fox-58267-1486294.jpg'
import {useFormik} from 'formik'
import * as yup from 'yup'

function SignIn() {

const onSubmit=(e)=>{
   e.preventDefault();
    console.log("submitted")
}

const passwordRules=/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;
  const basicSchema=yup.object().shape({
    email:yup.string().email("Please enter a valid email").required("Required"),
    age: yup.number().positive().integer().required("Required"),
    password:yup
    .string()
    .min(5)
    .matches(passwordRules,{message:"Please create a stronger password"})
    .required("Required"),
    confirmPassword:yup.string().oneOf([yup.ref("password"),null],"Passwords must match")
    .required("Required")
  }) 

  const{values,errors, touched,handleBlur,handleChange,handleSubmit}=useFormik({
  initialValues:{
    email:"",
    age:"",
    password:"",
    confirmPassword:"",
  },
  validationSchema: basicSchema,
  onSubmit,
  })

  return (

    <>
    <div className='bg-cover bg-fixed bg-center h-screen w-screen  ' style={{backgroundImage:`url(${image})`}}>
        <div className='flex justify-center content-center items-center h-[500px] pt-16'>
      <form onSubmit={handleSubmit}
       autoComplete='off'>
        <label htmlFor='email' className='text-xl text-cyan-50 z-10 '>Email </label><br/>
        <input 
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        id="email" type="email" placeholder='   Enter email' 
        className={` text-cyan-50 rounded-lg bg-transparent border p-1 w-[300px] shadow-md shadow-blue-500 z-10
         ${errors.email && touched.email?"border-red-500 shadow-red-600":"border" }
        `}/>
        {errors.email && touched.email && <p className='text-red-500'> invalid email</p>}
        <br/>
        <br/>
        
        <label htmlFor='age' className='text-xl text-cyan-50'> Age</label><br/>
        <input 
        value={values.age}
        onChange={handleChange}
        onBlur={handleBlur}
        id="age" type="number" placeholder='   Enter your age'
         className={` text-cyan-50 rounded-lg bg-transparent border p-1 w-[300px] shadow-md shadow-blue-500 z-10
         ${errors.age && touched.age?"border-red-500 shadow-red-600":"border" }
         `}/>
         {errors.age && touched.age && <p className='text-red-500'>invalid age</p>}
        <br/>
        <br/>

        <label htmlFor='password' className='text-xl text-cyan-50'>Password </label><br/>
        <input 
        value={values.password}
        onChange={handleChange}
        onBlur={handleBlur}
        id="password" type="password" placeholder='   Enter your password'
        className={` text-cyan-50 rounded-lg bg-transparent border p-1 w-[300px] shadow-md shadow-blue-500 z-10
        ${errors.password && touched.password?"border-red-500 shadow-red-600":"border" }
         `}/>
         {errors.password && touched.password && <p className='text-red-500'>Invalid Password</p>}
        <br/>
        <br/>
        <label htmlFor='confirmPassword' className='text-xl text-cyan-50'>Confirm Password </label><br/>
        <input 
        value={values.confirmPassword}
        onChange={handleChange}
        onBlur={handleBlur}
        id="confirmPassword" type="password" placeholder='   Confirm password'
        className={` text-cyan-50 rounded-lg bg-transparent border p-1 w-[300px] shadow-md shadow-blue-500 z-10
            ${errors.confirmPassword && touched.confirmPassword?"border-red-500 shadow-red-600":"border" }
           `}/>
            {errors.confirmPassword && touched.confirmPassword && <p className='text-red-500'>Password doesn't match</p>}
        <br/>
        <br/>

        <button className='border text-cyan-50 w-28 h-10 rounded-lg translate-x-24 shadow-md shadow-blue-500 hover:-translate-y-2 z-10'>Submit</button>
      </form>
      </div>
       
    </div>
    </>
  )
}
 
export default SignIn