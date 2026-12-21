import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa';
import { FaX } from 'react-icons/fa6';
import {toast,ToastContainer} from 'react-toastify'
import { updateUserAPI } from '../../services/allAPI.js';
import axiosInstance from '../../api/axiosInstance';
import { useNavigate } from 'react-router-dom'

function Edit() {

  const[offCanvas,setOffCanvas]=useState(false)
  const[userDetails,setUserDetails]=useState({
    username:"",
    password:"",
    cpassword:"",
    picture:"",
    role:"",
    bio:"",
    id:""
  })
const navigate = useNavigate()
  const[existingPicture,setExistingPicture]=useState("")

  const[imgFileType,setImgFileType]=useState(false)
  const[preview,setPreview]=useState("")
  const[passWordMatch,setPassWordMatch]=useState(true)

  useEffect(()=>{
    if(sessionStorage.getItem("user")){
      const user=JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({...userDetails,username:user.username,role:user.role,bio:user.bio,id:user._id})
      setExistingPicture(user.profilePic)
    }
   

  },[])

  const handleFileUpload=(e)=>{
    console.log(e.target.files[0])
    const imgFile=e.target.files[0]
    if(imgFile.type.startsWith('image/')){
      setUserDetails({...userDetails,picture:e.target.files[0]})
      const url=URL.createObjectURL(e.target.files[0])
      console.log(url);
      setPreview(url)
      setImgFileType(true)
    }
    else{
      setImgFileType(false)
    }
    
  }

const checkPasswordMatch=(data)=>{
  setUserDetails({...userDetails,cpassword:data})
  userDetails.password==data?setPassWordMatch(true):setPassWordMatch(false)
}
const handleReset=()=>{
   const user=JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({...userDetails,username:user.username,role:user.role,bio:user.bio,id:user._id})
     setExistingPicture(user.profilePic)
     setPreview("")
     setImgFileType(false)
     setPassWordMatch(true)
}
const handleUpdateUser=async()=>{
  const{id,username,password,cpassword,picture,bio}=userDetails
  if(!username||!password||!cpassword||!bio){
    toast.info("please fill missing fields")
  }else if(passWordMatch){
    const reqBody=new FormData()
    for(let key in userDetails){
      // 
      if(key!='picture'){
        reqBody.append(key,userDetails[key])
      }else{
        preview?reqBody.append("profilePic",picture): reqBody.append("profilePic",existingPicture)
      }
    }
    
// api call
const result=await updateUserAPI(id,reqBody)
console.log(result)
if(result.status==200){
  toast.success("user updated")
  setTimeout(()=>{
    sessionStorage.clear()
navigate('/login')
  },2500)
}

    // console.log(username,password,cpassword,picture,bio )
 

  }
}
  return (
    <div>
      <button onClick={()=>setOffCanvas(true)} className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'><FaPen className='me-2'/>Edit</button>
    {offCanvas&& <div>
      <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
    <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
      {/* head */}
      <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>
        <h1 >Update User Profile</h1>
        <FaX onClick={()=>setOffCanvas(false)}/>
      </div>
      {/* body */}
      <div className='flex justify-center items-center flex-col my-5'>
        {/* edit picture */}
        <label htmlFor="userProfile">
          <input onChange={e=>handleFileUpload(e)} type="file" id='userProfile' hidden />
         { existingPicture==""?
          <img src={preview?preview:"https://static.vecteezy.com/system/resources/thumbnails/067/098/385/small_2x/social-network-default-profile-picture-avatar-icon-isolated-illustration-vector.jpg"} style={{width:'100px', height:'100px',borderRadius:'50%'}} className='border border-gray-300 z-52' alt="user" />:
          existingPicture.startsWith("https://lh3.googleusercontent.com/")?
           <img src={preview?preview:existingPicture} style={{width:'100px', height:'100px',borderRadius:'50%'}} className='border border-gray-300 z-52' alt="user" />:
           <img src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} style={{width:'100px', height:'100px',borderRadius:'50%'}} className='border border-gray-300 z-52' alt="user" />
          }
          <button className='bg-black text-white px-3 py-2 rounded z-53 fixed' style={{marginLeft:'50px',marginTop:'-15px'}}><FaPen/> </button>
        </label>
{    !preview&&    <div className='mt-5 text-yellow-500 text-sm'>*Only Accept Image File</div>
}        {/* username */}
        <div className='mt-10 mb-3 w-full px-5'>
          <input value={userDetails.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='Username' className='w-full border border-gray-300 rounded p-2' name="" id="" />
        </div>
        {/* new password */}
        <div className=' mb-3 w-full px-5'>
          <input value={userDetails.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})} type="password" placeholder='New Password' className='w-full border border-gray-300 rounded p-2' name="" id="" />
        </div>
        {/* confirm password */}
        <div className=' mb-3 w-full px-5'>
          <input value={userDetails.cpassword} onChange={e=>checkPasswordMatch(e.target.value)} type="password" placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' name="" id="" />
        </div>
{    !passWordMatch&&    <div className='mb-3 text-yellow-500 text-sm'>*Password and Confirm Password must be same</div>
}        {/* bio */}
        <div className=' mb-3 w-full px-5'>
          <input value={userDetails.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})}  type="text" placeholder='Bio' className='w-full border border-gray-300 rounded p-2' name="" id="" />
        </div>
        {/* reset & update button */}
        <div className='flex justify-end w-full px-5 mt-5'>
          <button onClick={handleReset} className='bg-yellow-600 text-white py-2 px-3 rounded'>RESET</button>
          <button onClick={handleUpdateUser} className='bg-green-600 text-white py-2 px-3 rounded ms-5'>UPDATE</button>
        </div>
      </div>
    </div>
    </div>}
 {/* toaster */}
      <ToastContainer position='top-right' autoClose={3000} theme='colored'/>

    </div>
  )
}

export default Edit