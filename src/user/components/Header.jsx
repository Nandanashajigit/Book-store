import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import { FaBars, FaFacebook, FaGear, FaInstagram, FaPowerOff, FaUser, FaXTwitter } from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'
import { routerContext } from '../../contextAPI/AuthGuard'
const navigate = useNavigate()
function Header() {
  const [toggle, setToggle] = useState(false)
  const [dropDown, setDropDown] = useState(false)
  const [token, setToken] = useState('')
   const[dp,setDp]=useState('')
   const[userId,setUserId]=useState('')
   const[role,setRole,authorisedUser,setAuthorisedUser]=useContext(routerContext)


   const logOut=()=>{
    sessionStorage.clear()
    setAuthorisedUser(false)
    setToggle(false)
    setToken("")
    setDp("")
    setDropDown(false)
    navigate('/')
   }
useEffect(()=>{
  if(sessionStorage.getItem("token")&&sessionStorage.getItem("user")){
    const userToken=sessionStorage.getItem("token")
    const user=JSON.parse(sessionStorage.getItem("user"))
    setToken(userToken)
    setDp(user.profilePic)
    setUserId(user._id)
  }
},[token])


  return (
    <div>
      {/* Header top part */}
      <div className="grid grid-cols-3 p-3">

        {/* logo */}
        <div className="flex items-center">
          <img
            width={'50px'}
            height={'50px'}
            src="https://cdn.vectorstock.com/i/1000v/79/51/stacked-books-vector-1027951.jpg"
            alt="logo"
          />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>
            BOOKSTORE
          </h1>
        </div>

        {/* title */}
        <div className="md:flex justify-center items-center hidden">
          <h1 className='text-3xl font-bold'>BOOK STORE</h1>
        </div>

        {/* login */}
        <div className="md:flex items-center justify-end hidden">

          <FaInstagram />
          <FaXTwitter className='mx-1' />
          <FaFacebook />

          {/* login link/profile icon block */}
          {!token ?
            <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'>
              <FaUser className='me-1' />Login
            </Link>
            :
            <div>
              {/* profile icon */}
              <button onClick={() => setDropDown(!dropDown)} className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
                <img
                  width={'40px'}
                  height={'40px'}
                  style={{borderRadius:'50%'}}
                  src={dp==''?"https://static.vecteezy.com/system/resources/thumbnails/067/098/385/small_2x/social-network-default-profile-picture-avatar-icon-isolated-illustration-vector.jpg":dp.startsWith("")}
                  alt="profile"
                />
              </button>

              {/* dropdown menu */}
              {dropDown &&
                <div className="absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2">

                  {/* profile link */}
                  <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                    <FaGear className='me-1' />Profile
                  </Link>

                  {/* logout btn */}
                  <button onClick={logOut} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                    <FaPowerOff className='me-1' />Logout
                  </button>

                </div>
              }
            </div>
          }
        </div>
      </div>

      {/* Navigation part */}
      <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>

        {/* menu & login at small screen */}
        <div className='flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden'>

          <button onClick={() => setToggle(!toggle)}>
            <FaBars />
          </button>

          {/* login link/profile icon block */}
          {!token ?
            <Link to={'/login'} className='border border-white rounded px-3 py-2 ms-3 flex items-center hover:bg-white hover:text-black'>
              <FaUser className='me-1' />Login
            </Link>
            :
            <div>

              {/* profile icon */}
              <button onClick={() => setDropDown(!dropDown)} className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
                <img
                  width={'40px'}
                  height={'40px'}
                  src="https://static.vecteezy.com/system/resources/thumbnails/067/098/385/small_2x/social-network-default-profile-picture-avatar-icon-isolated-illustration-vector.jpg"
                  alt="profile"
                />
              </button>

              {/* dropdown */}
              {dropDown &&
                <div className="absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2">

                  {/* profile link */}
                  <Link to={'/profile/:id'} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                    <FaGear className='me-1' />Profile
                  </Link>

                  {/* logout btn */}
                  <button onClick={logOut} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                    <FaPowerOff className='me-1' />Logout
                  </button>

                </div>
              }
            </div>
          }
        </div>

        {/* Navigation links */}
        <ul className={toggle ? 'flex flex-col md:flex-row' : 'md:flex hidden'}>

          <li>
            <Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>HOME</Link>
          </li>

          <li>
            <Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>BOOKS</Link>
          </li>

          <li>
            <Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>CONTACT</Link>
          </li>

        </ul>

      </nav>
    </div>
  )
}

export default Header