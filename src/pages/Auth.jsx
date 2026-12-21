import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa6'
import {useFormik } from 'formik'
import * as Yup from 'yup'
import {toast,ToastContainer} from 'react-toastify'
import { registerAPI,loginAPI } from '../services/allAPI.js'
 import {jwtDecode} from 'jwt-decode'
import { googleLoginAPI } from '../services/allAPI.js'
import { GoogleLogin } from '@react-oauth/google'
function Auth({register}) {

const[togglePassword,setTogglePassword]=useState(false)
const navigate=useNavigate()
const formik=useFormik({
  initialValues:{
    username:"demo",
    email:"",
    password:""
  },
  validationSchema: Yup.object({
    username:Yup.string().min(3,"must be atleast three characters").required("username required"),
    email:Yup.string().email("invalid email").required("email required"),
    password:Yup.string().required("invalid password")
  }),
  onSubmit:(values,{resetForm})=>{
    if(register){
      console.log("register api")
      handleRegister(values)
    }else{
      console.log("login api")
      handleLogin(values)

    }
    resetForm()
  }
})

const handleRegister=async(userData)=>{
  const result=await registerAPI(userData)
  console.log(result)
  if(result.status==200){
    toast.success("user registered")
  }else{
    toast.error(result.response)

  }
  navigate('/login')
}

const handleLogin=async(userData)=>{
  const result = await loginAPI(userData)
  console.log(result)
  if(result.status==200){
    toast.success("login successfull")
    sessionStorage.setItem("token",result.data.token)
    sessionStorage.setItem("user",JSON.stringify(result.data.user))
    setTimeout(()=>{
      if(result.data.user.role=='admin'){
        navigate('/admin')
      }else{
        navigate('/')
      }
    },2500)
  }else{
    toast.error(result.response)
  }

}

const handleGoogleLogin=async(credentialResponse)=>{
// console.log(credentialResponse)
const{name,email,picture}=jwtDecode(credentialResponse.credential)
// console.log(name,email,picture)
// api call
 const result =await googleLoginAPI({username:name,email,password:"googlePassword",profilePic:picture})
 console.log(result)
 if(result.status==200){
    toast.success("login successfull")
    sessionStorage.setItem("token",result.data.token)
    sessionStorage.setItem("user",JSON.stringify(result.data.user))
    setTimeout(()=>{
      if(result.data.role=='admin'){
        navigate('/admin')
      }else{
        navigate('/')
      }
    },2500)
  }else{
    toast.error(result.response)
  }
}



  return (
    <>
      <div className="w-full min-h-screen flex justify-center items-center bg-[url(/landing.jpg)] bg-cover bg-center text-white">
      <div className="p-10">
        <h1 className='text-center font-bold text-3xl'>BOOK STORE</h1>
        <div style={{width:'400px'}} className="bg-black text-white p-5 flex justify-center items-center flex-col my-5">
          <div style={{width:'80px', height:'80px',borderRadius:'50%'}} className="border mb-5 flex justify-center items-center">
          <FaUser className='text-3xl'/>
        </div>
        <h1 className='text-2xl'>{register ? "Register":"Login"}</h1>
        <form className='my-5 w-full' onSubmit={formik.handleSubmit}>
          {/* username */}
          {
          register &&
          <>
          <input value={formik.values.username} onChange={formik.handleChange} name='username' className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' type="text" placeholder='Username' />
          <div className="mb-3 text-xs text-yellow-400"> {formik.errors.username}</div>
          </>
          }
          {/* email */}
           <input name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' type="text" placeholder='E-mail' />
          <div className="mb-3 text-xs text-yellow-400">{formik.errors.email}</div>
          {/* password */}
          <div className="flex items-center">
         <input name='password' value={formik.values.password} onChange={formik.handleChange} className='bg-white p-2 w-full rounded  mb-3 text-black' type={togglePassword?"text":"password"} placeholder='Password' /> 
         {togglePassword ? 
         <FaEyeSlash onClick={()=> setTogglePassword(!togglePassword)}
         className='text-gray-500 cursor-pointer' style={{marginTop:'-20px',marginLeft:'-30px'}
        }/>:
         <FaEye
   onClick={()=> setTogglePassword(!togglePassword)}
         className='text-gray-500 cursor-pointer' style={{marginTop:'-20px',marginLeft:'-30px'}
        }/>}
        
                  </div>
          <div className="mb-3 text-xs text-yellow-400">{formik.errors.password}</div>




          {/* forgot password */}
          <div className="flex justify-between mb-5">
            <p className='text-xs text-orange-300'>*Never share your password with others.</p>
            {!register &&
            <button className='text-xs underline'>Forgot Password</button>
            }
          </div>
          {/* login / register button */}
          <div className="text-center">
            {
              register ?
              <button type='submit' className='bg-green-700 p-2 w-full rounded'>REGISTER</button>
              :
              <button type='submit' className='bg-green-700 p-2 w-full rounded'>LOGIN</button>
            }
          </div>
{/* google authentication */}
{
  !register &&
  <div className="my-5 text-center">
    <p>------------------or------------------</p>
<div className='mt-2 flex justify-center items-center w-full'>

   <GoogleLogin
  onSuccess={credentialResponse => {
    

    handleGoogleLogin(credentialResponse)
  }}
  onError={() => {
    console.log(" LOGIN FAILED")
  }}
/>
  </div>
  </div>
}
        {/*new/ already existing user  */}
        <div className="my-5 text-center">
          {
            register?
            <p className='text-blue-500'>Existing User ?<Link to={'/login'} className='underline ms-5'>Login</Link>
            </p>
            :
            <p className='text-blue-500'>New User ?<Link to={'/register'} className='underline ms-5'>Register</Link>
            </p>
          }
        </div>
        </form>
</div>
      </div>
      {/* toaster */}
      <ToastContainer position='top-right' autoClose={3000} theme='colored'/>

      </div>
    </>
  )
}

export default Auth
