//  import React from 'react'
// import Adminheader from '../components/Adminheader'
// import Adminsidebar from '../components/Adminsidebar'
// import { FaPen } from 'react-icons/fa6'

// function Adminsettings() {
//   return (
//     <div>
//       <Adminheader/>
//       <div className="md:grid grid-cols-5 gap-2">
//         <div className="col-span-1">
//           <Adminsidebar/>

//         </div>
//         <div className="col-span-4 p-10">
//           <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>
//           <div className="md:grid grid-cols-2 items-center">
//             {/* text part */}
//             <div>
// <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>
// <p className='text-justify'>This is your personal administration space where you can manage your account details, system preferences,and platform roles with ease. From here, you can update essential information such as your username,password, contact details, and notification preferences - ensuring your acess remains secure and personalized. </p>
// <h4 className='text-lg my-5 font-medium'>🔧 What You Can Manage in This Section:</h4>
// <ul>
//   <li>✏️ Update personal details(name,email,role,profile picture)</li>
//   <li>🔐 Change or reset your password</li>
//   <li>📢 Configure notification and alert preferences</li>
//   <li>👥 Manage permissions based on assigned access level</li>
//   <li>🧩 Customize dashboard visibility and layout </li>
// </ul>
// <p className='my-5 text-justify'>Your profile settings help ensure your administrative tools work the way you need them to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly. Continue managing, updating, and improving the system — one step at a time. 🚀📚</p>
//             </div>
//            {/* edit form */}
//           <div className="flex justify-center items-center flex-col m-10 bg-blue-100 p-5 rounded">
//               {/* edit picture */}
//               <label htmlFor="userProfile">
//               <input  type="file" id='userProfile' hidden />

//                             <img style={{width:'100px',height:'100px',borderRadius:'50%'}} className='border border-gray-300 z-52' src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" alt="user" />
                            
//               <button  className="bg-black text-white px-3 py-2 rounded z-53" style={{ marginLeft: '50px', marginTop: '-15px' }}> <FaPen /> </button>
//             </label>
//           <div className="mt-5  text-yellow-500 text-sm">*Only accept image file</div>
//               {/* username */}
//               <div className="mt-10 mb-3 w-full px-5">
//                   <input  type="text" placeholder='Username' className='w-full border border-gray-300 rounded p-2' />
//               </div>
//               {/* new password */}
//               <div className=" mb-3 w-full px-5">
//                   <input  type="password" placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
//               </div>
//               {/* confirm password */}
//              <div className=" mb-3 w-full px-5">
//                   <input   type="password" placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
//               </div>
//                <div className="mb-3  text-yellow-500 text-sm">*Password and confirm passowrd must be same</div>
//               {/* reset & update button */}
//               <div className="flex justify-end w-full px-5 mt-5">
//                   <button   className="bg-yellow-600 text-white py-2 px-3 rounded">RESET</button>
//                   <button  className="bg-green-600 text-white py-2 px-3 rounded ms-5">UPDATE</button>
//               </div>
//           </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Adminsettings






import React, { useEffect, useState } from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { FaPen } from 'react-icons/fa6'
import { toast, ToastContainer } from 'react-toastify'
import { updateUserAPI } from '../../services/allAPI.js'
import axiosInstance from '../../api/axiosInstance'

function Adminsettings() {

  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cpassword: "",
    picture: "",
    id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [passWordMatch, setPassWordMatch] = useState(true)
  const [imgFileType, setImgFileType] = useState(true)

  // Get admin details
  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user") || "null")

    if (user) {
      setUserDetails({
        username: user.username || "",
        password: "",
        cpassword: "",
        picture: "",
        id: user._id  || ""
      })

      setExistingPicture(user.profilePic || "")
    }
  }, [])

  // Image upload
  const handleFileUpload = (e) => {
    const imgFile = e.target.files[0]

    if (imgFile && imgFile.type.startsWith('image/')) {
      setUserDetails(prev => ({
        ...prev,
        picture: imgFile
      }))

      setPreview(URL.createObjectURL(imgFile))
      setImgFileType(true)
    }
    else if (imgFile) {
      setImgFileType(false)
      toast.warning("Please select an image file")
    }
  }

  // Password matching
  const checkPasswordMatch = (data) => {
    setUserDetails(prev => ({
      ...prev,
      cpassword: data
    }))

    setPassWordMatch(userDetails.password === data)
  }

  // Reset
  const handleReset = () => {
    const user = JSON.parse(sessionStorage.getItem("user") || "null")

    if (user) {
      setUserDetails({
        username: user.username || "",
        password: "",
        cpassword: "",
        picture: "",
        id: user._id || user.id || ""
      })

      setExistingPicture(user.profilePic || "")
      setPreview("")
      setImgFileType(true)
      setPassWordMatch(true)
    }
  }

  // Update admin
  const handleUpdateAdmin = async () => {

    const { id, username, password, cpassword, picture } = userDetails

    if (!username || !password || !cpassword) {
      toast.info("Please fill missing fields")
    }
    else if (!passWordMatch) {
      toast.warning("Password and Confirm Password must be same")
    }
    else if (!id) {
      toast.error("Admin ID not found")
    }
    else if (!imgFileType) {
      toast.warning("Please select a valid image")
    }
    else {

      try {

        const reqBody = new FormData()

        reqBody.append("username", username)
        reqBody.append("password", password)
        reqBody.append("cpassword", cpassword)

        if (preview && picture) {
          reqBody.append("profilePic", picture)
        }

        const result = await updateUserAPI(id, reqBody)

        console.log(result)

        if (result.status === 200) {

          toast.success("Admin updated successfully")

          const oldUser = JSON.parse(
            sessionStorage.getItem("user") || "{}"
          )

          const responseUser =
            result.data?.updatedUser ||
            result.data?.user ||
            {}

          const updatedUser = {
            ...oldUser,
            ...responseUser,
            username
          }

          if (preview && picture) {
            updatedUser.profilePic =
              responseUser.profilePic || updatedUser.profilePic
          }

          sessionStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
          )

          setExistingPicture(updatedUser.profilePic || "")
          setPreview("")

          setUserDetails(prev => ({
            ...prev,
            password: "",
            cpassword: "",
            picture: ""
          }))

        }
        else {
          toast.error("Update failed")
        }

      }
      catch (error) {
        console.log(error)
        toast.error(
          error.response?.data?.message || "Something went wrong"
        )
      }
    }
  }

  // Profile picture display
  const getProfileImage = () => {

    if (preview) return preview

    if (!existingPicture) {
      return "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
    }

    if (existingPicture.startsWith("https://")) {
      return existingPicture
    }

    return `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`
  }

  return (
    <div>
      <Adminheader />

      <div className="md:grid grid-cols-5 gap-2">

        <div className="col-span-1">
          <Adminsidebar />
        </div>

        <div className="col-span-4 p-10">

          <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>

          <div className="md:grid grid-cols-2 items-center">

            {/* text part */}
            <div>
              <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>

              <p className='text-justify'>This is your personal administration space where you can manage your account details, system preferences,and platform roles with ease. From here, you can update essential information such as your username,password, contact details, and notification preferences - ensuring your acess remains secure and personalized. </p>

              <h4 className='text-lg my-5 font-medium'>🔧 What You Can Manage in This Section:</h4>

              <ul>
                <li>✏️ Update personal details(name,email,role,profile picture)</li>
                <li>🔐 Change or reset your password</li>
                <li>📢 Configure notification and alert preferences</li>
                <li>👥 Manage permissions based on assigned access level</li>
                <li>🧩 Customize dashboard visibility and layout </li>
              </ul>

              <p className='my-5 text-justify'>Your profile settings help ensure your administrative tools work the way you need them to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly. Continue managing, updating, and improving the system — one step at a time. 🚀📚</p>
            </div>

            {/* edit form */}
            <div className="flex justify-center items-center flex-col m-10 bg-blue-100 p-5 rounded">

              {/* edit picture */}
              <label htmlFor="userProfile">

                <input
                  onChange={handleFileUpload}
                  type="file"
                  id='userProfile'
                  accept="image/*"
                  hidden
                />

                <img
                  style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                  className='border border-gray-300 z-52'
                  src={getProfileImage()}
                  alt="user"
                />

                <button
                  type="button"
                  className="bg-black text-white px-3 py-2 rounded z-53"
                  style={{ marginLeft: '50px', marginTop: '-15px' }}
                >
                  <FaPen />
                </button>

              </label>

              <div className="mt-5 text-yellow-500 text-sm">
                *Only accept image file
              </div>

              {/* username */}
              <div className="mt-10 mb-3 w-full px-5">
                <input
                  value={userDetails.username}
                  onChange={e => setUserDetails({
                    ...userDetails,
                    username: e.target.value
                  })}
                  type="text"
                  placeholder='Username'
                  className='w-full border border-gray-300 rounded p-2'
                />
              </div>

              {/* new password */}
              <div className="mb-3 w-full px-5">
                <input
                  value={userDetails.password}
                  onChange={e => {
                    setUserDetails(prev => ({
                      ...prev,
                      password: e.target.value
                    }))
                    setPassWordMatch(e.target.value === userDetails.cpassword)
                  }}
                  type="password"
                  placeholder='New Password'
                  className='w-full border border-gray-300 rounded p-2'
                />
              </div>

              {/* confirm password */}
              <div className="mb-3 w-full px-5">
                <input
                  value={userDetails.cpassword}
                  onChange={e => checkPasswordMatch(e.target.value)}
                  type="password"
                  placeholder='Confirm Password'
                  className='w-full border border-gray-300 rounded p-2'
                />
              </div>

              {!passWordMatch && (
                <div className="mb-3 text-yellow-500 text-sm">
                  *Password and confirm password must be same
                </div>
              )}

              {/* reset & update button */}
              <div className="flex justify-end w-full px-5 mt-5">

                <button
                  onClick={handleReset}
                  type="button"
                  className="bg-yellow-600 text-white py-2 px-3 rounded"
                >
                  RESET
                </button>

                <button
                  onClick={handleUpdateAdmin}
                  type="button"
                  className="bg-green-600 text-white py-2 px-3 rounded ms-5"
                >
                  UPDATE
                </button>

              </div>

            </div>

          </div>
        </div>
      </div>

      <ToastContainer position='top-right' autoClose={3000} theme='colored' />

    </div>
  )
}

export default Adminsettings
