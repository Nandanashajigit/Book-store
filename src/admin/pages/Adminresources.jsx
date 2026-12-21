import React, { useEffect, useState } from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { adminAllBooksAPI } from '../../services/allAPI.js'
import { adminAllUsersAPI } from '../../services/allAPI.js'
import axiosInstance from '../../api/axiosInstance'
import { toast, ToastContainer } from 'react-toastify'
import { booksStatusAPI } from '../../services/allAPI.js'

function Adminresources() {
  const[currentTab,setCurrentTab]=useState(1)
    const[allBooks,setAllBooks]=useState([])
    const [allUsers, setAllUsers] = useState([])

const getAllBooks =async()=>{
  const result=await adminAllBooksAPI()
  if(result.status==200){
    setAllBooks(result.data)
  }
}
const getAllUsers = async () => {
    const result = await adminAllUsersAPI()

    if (result.status === 200) {
        setAllUsers(result.data)
    }
}
const updateStatus = async (id) => {
    const result = await booksStatusAPI(id)

    if (result.status === 200) {
        toast.success("Book Approved ")
getAllBooks()
        
    }
}
useEffect(()=>{
  getAllBooks()
      getAllUsers()

},[])
  return (
    <div>
      <Adminheader/>
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar/>
        </div>
        <div className="col-span-4 p-10">
          <h1 className='text-3xl font-bold text-center mb-10'>All Resources</h1>
          {/* tabs */ }
          <div className="flex justify-center items-center my-8 font-medium text-lg">
        <p onClick={()=>setCurrentTab(1)} className={currentTab==1 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer':'p-4 border-gray-200 border-b rounded cursor-pointer'} > Books</p>
        <p onClick={()=>setCurrentTab(2)} className={currentTab==2 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer':'p-4 border-gray-200 border-b rounded cursor-pointer'} >  Users</p>
    
          </div>
          {/*  tab contents*/}
          {
            currentTab==1 && 
            <div className="md:grid grid-cols-4 w-full my-5">
{/* duplicate according to book */}

   
{allBooks.length>0?allBooks.map(book=>( <div className='shadow rounded p-3 m-4 md:my-0 '>
          <img width={'100%'} height={'300px'} src={book.imageURL} alt="book" />
          <div className="flex flex-col justify-center items-center mt-4">
            <h2 className='text-blue-700 font-bold text-xl'>{book.author}</h2>
            <h3 className='text-lg'>{book.title}</h3>
            <p className='font-bold text-red-500'>{book.discountPrice}</p>
            {/* approve btn/ check mark icon */}
          {
            book.status!="approved"?  <button on onClick={()=>updateStatus(book._id)} className='bg-green-600 text-white p-2 mt-2 w-full'>APPROVE</button>:
                      <img width={'50%'} className='mt-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnQeAlTz5WhRjcQ1FJnR0g4YaADEnn_QHD8XYhkFI_sg&s" alt="ceck mark" />

       
          } </div>   
</div>)):<p>Nothing to display</p>}
            </div>
          }

           {
            currentTab==2 && 
            <div className="md:grid grid-cols-4 w-full my-5">
{/* duplicate according to users */}
           {  allUsers.length > 0 ?
                allUsers.map(user => ( <div className="rounded bg-gray-200 p-2 m-2">
                            <p className='font-bold text-red-500 text-md'>ID :{user._id}</p>
                            <div className="flex mt-3 items-center">

<img width={'80px'} height={'80px'} style={{borderRadius:'50%'}} src={user?.profilePic==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png":user?.profilePic.startsWith("https://lh3.googleusercontent.com/")?user?.profilePic:`${axiosInstance.defaults.baseURL}/uploads/${user?.profilePic}` } alt="user" />
                              <div className="flex flex-col ml-3 w-full">
                               <h4 className='text-blue-400 font-bold text-md'>{user.username}</h4> 
                               <p className='text-xs'>{user.email}</p>
                              </div>
                            </div>

              </div>)):
               <p>Nothing to display</p>
              }
            </div>
          }
 
        </div>
      </div>
    </div>
  )
}

export default Adminresources
