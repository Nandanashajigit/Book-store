import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaBars } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import { getAllBooksAPI } from '../../services/allAPI.js'

import { searchContext } from '../../contextAPI/ShareContext';

function Books() {
    const { searchKey, setSearchKey } = useContext(searchContext);
  
  const[allBooks,setAllBooks]=useState([])
  const[token,setToken]=useState("")
  const[allBooksDummy,setAllBooksDummy]=useState([])
  const[toggle,setToggle]=useState(false)
  const[categoryList,setCategoryList]=useState([])
  const getAllBooks=async()=>{
    const result=await getAllBooksAPI(searchKey)
    if(result.status==200){
      setAllBooks(result.data)
      setAllBooksDummy(result.data)
      // const temporaryCategoryList=result.data.map(item=>item.category)
      const temporaryCategoryList = result.data.map(item =>
  item.category.trim()
)
      setCategoryList([...new Set(temporaryCategoryList)])




    }
  }

  const filterCategory=(category)=>{
    if(category!='all'){
setAllBooks(allBooksDummy.filter(item=>item.category==category
))
    }else{
      getAllBooks()
    }
  }
  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      const userToken=sessionStorage.getItem("token")
      setToken(userToken)
    
    getAllBooks()
    }
  },[searchKey])

  return (
    <>
      <Header/>
      {/* header */}
{token?<div><div className="flex flex-col justify-center items-center my-5">
  <h1 className='text-3xl font-bold my-5'>All Books</h1>
  <div className="flex my-5">
    <input value={searchKey}
  onChange={(e) => setSearchKey(e.target.value)} type="text" className='p-2 border border-gray-200 w-100' placeholder='Search By Book Title' />
    <button onClick={getAllBooks} className='p-2 bg-blue-800 text-white'>Search</button>
  </div>
  </div>
  {/* grid - filter & book card */}
  <div className="md:grid grid-cols-4 p-5 md:px-40 mb-10">
    {/* filter */}
    <div className="col-span-1">
<div className="flex justify-between">
  <h1 className='text-2xl font-bold'>Filter</h1>
  <button onClick={()=>setToggle(!toggle)} className='font-bold text-2xl md:hidden'><FaBars/></button>
</div>
{/* filter category */}
{<div className={toggle?"block":'hidden md:block'}>
   <div className="mt-3">
    <input onClick={()=>filterCategory('all')} type="radio" name='filter' id='no-filter' />
    <label className='ms-3' htmlFor="no-filter">All</label>
   </div>
   {/* duplicate filter category */}
   { categoryList.map(category=>(<div key={category} className="mt-3">
    <input onClick={()=>filterCategory(category)} id={category} type="radio" name='filter'  />
    <label className='ms-3' htmlFor={category}>{category}</label>
   </div>))}
</div>}

    </div>
    {/* book card */}
    <div className="col-span-3">
<div className="md:grid grid-cols-4 w-full mt-5 md:mt-0">
  {/* duplicate according to book */}
   {
    allBooks.map(book=>( <div hidden={book.status=="pending" || book.status=="sold" } className='shadow rounded p-3 m-4 md:mb-2 '>
          <img width={'100%'} height={'300px'} src={book.imageURL} alt="book" />
          <div className="flex flex-col justify-center items-center mt-4">
            <h2 className='text-blue-700 font-bold text-xl'>{book.author}</h2>
            <h3 className='text-lg'>{book.title}</h3>
            <Link to={`/books/${book._id}`} className="bg-blue-800 p-2 text-white mt-2">View Book</Link>
          </div>
        </div>))
   }
</div>
      
    </div>
  </div>
</div>:<div className='w-full h-screen flex justify-center items-center flex-col'>
  <img className='w-50' src="https://i.pinimg.com/originals/0e/ba/d4/0ebad4510c15d2e8827edbccb6afe598.gif" alt='login icon'/>
  <p className='text-lg font-bold my-15'>Please <Link to={'/login'} className='text-blue-600 underline'>Login</Link> To Explore More....</p>

</div>
}
      
    </>
  )
}

export default Books
