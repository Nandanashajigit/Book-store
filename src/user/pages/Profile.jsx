import Header from '../components/Header'
import {  FaCircleCheck } from 'react-icons/fa6'
import Edit from '../components/Edit'
import Bookstatus from '../components/Bookstatus'
import Uploadbook from '../components/Uploadbook'
import Purchase from '../components/Purchase'

import React, { useEffect, useState } from 'react'
import axiosInstance from '../../api/axiosInstance'

function Profile() {
  const [currentTab,setCurrentTab]=useState(1)
  const[dp,setDp]=useState("")
  const[username,setUsername]=useState("")
  const[bio,setBio]=useState("")
  
   useEffect(()=>{
      if(sessionStorage.getItem("token")&& sessionStorage.getItem("user")){
        const user=JSON.parse(sessionStorage.getItem("user"))
        setDp(user.profilePic)
        setUsername(user.username)
                setBio(user.bio)

      }
    },[])
  return (
    <>
    <Header/>
    <div style={{height:'200px'}} className="bg-black"></div>
    <div style={{width:'230px',height:'230px',borderRadius:'50%',marginTop:'-130px',marginLeft:'70px'}} className="bg-white p-3">
      <img style={{width:'200px',height:'200px',borderRadius:'50%'}} src={dp==""?"https://static.vecteezy.com/system/resources/thumbnails/067/098/385/small_2x/social-network-default-profile-picture-avatar-icon-isolated-illustration-vector.jpg":dp.startsWith("https://lh3.googleusercontent.com/"
)?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="user" />
    </div>
    <div className="md:flex justify-between px-20 mt-5">
      <div className="flex items-center">
        <h1 className='font-black md:text-3xl text-2xl'>{username}</h1>
        <FaCircleCheck className='text-blue-400 ms-3'/>
      </div>
      <Edit/>
    </div>
    <p className='text-xl font-bold px-20 mt-5'>✨ {bio}</p>
    <p className='text-justify md:px-20 px-5 my-5'>This is your personal space where you can manage your account, explore your reading activity, track your orders, and save books you love. Whether you're building a wishlist, discovering new arrivals, or reviewing your recent purchases, this page keeps everything organized and easy to access. Your reading journey continues here — enjoy exploring, discovering, and collecting stories that inspire you.</p>
    <div className="md:px-40">
      {/* tab */}
      <div className="flex justify-center items-center my-8 font-medium text-lg">
        <p onClick={()=>setCurrentTab(1)} className={currentTab==1 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer':'p-4 border-gray-200 border-b rounded cursor-pointer'} >Upload Book</p>
        <p onClick={()=>setCurrentTab(2)} className={currentTab==2 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer':'p-4 border-gray-200 border-b rounded cursor-pointer'} >Upload Books Status</p>
     <p onClick={()=>setCurrentTab(3)} className={currentTab==3 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer':'p-4 border-gray-200 border-b rounded cursor-pointer'} > Purchase History</p>
     
      </div>
      {/* tab contents */}
      {currentTab==1 &&
      <div><Uploadbook/></div> 
      }
      {currentTab==2 &&
      <div><Bookstatus/></div> 
      }
      {currentTab==3 &&
      <div><Purchase/></div> 
      }
    </div>
      
    </>
  )
}

export default Profile
