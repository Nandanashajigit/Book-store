import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaSearch } from 'react-icons/fa'
import { Link,useNavigate  } from 'react-router-dom'
import { getHomeBooksAPI } from '../../services/allAPI.js'
import { toast, ToastContainer } from 'react-toastify'
import { searchContext } from '../../contextAPI/ShareContext';

function Home() {
  const[homeBooks,setHomeBooks]=useState([])
  const { searchKey, setSearchKey } = useContext(searchContext);
  const navigate=useNavigate ()
  const getHomeBooks = async()=>{
    const result =await getHomeBooksAPI()
    console.log(result.data)
    if(result.status==200){
      setHomeBooks(result.data)
    }
  }

  const handleSearch=()=>
  {
    if(!searchKey){
      toast.warning("please input book title")
    }else if (!sessionStorage.getItem("token")){
      toast.info("please login")
      setTimeout(()=>{
        navigate('/login')
      },2000)
    }else if(searchKey && sessionStorage.getItem("token")){
      navigate("/books")
    }else{
      toast.error("Something went wrong!!!")
    }
  }
  useEffect(()=>{
    getHomeBooks()
  },[])


  return (
    <>
      <Header/>
      {/* hero section */}
      <div style={{height:'500px'}} className='flex flex-col justify-center items-center bg-[url(landing.png)] bg-cover bg-center text-white'>
        <div style={{height:'500px', backgroundColor:'rgba(0,0,0,0.3)'}} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-6xl font-bold' >Wonderful Gifts</h1>
          <p>Gift your family and friends a book</p>
<div className="mt-9 flex items-center">
  <input onChange={(e)=>setSearchKey(e.target.value)} placeholder='Search a Book' type="text" className='bg-white p-2 rounded-3xl w-100 text-black'/>
  <FaSearch onClick={handleSearch} className='text-gray-500 cursor-pointer' style={{marginLeft:'-40px'}}/>
</div>
        </div>
      </div>
      {/* NEW ARRIVAL */}
      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-3xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-4xl my-2'>Explore Our Latest Collection</h1>
      <div className="md:grid grid-cols-4 w-full my-10">
        {homeBooks.length>0?homeBooks.map(book=>(<div className='shadow rounded p-3 m-4 md:my-0 '>
          <img width={'100%'} height={'300px'} src={book.imageURL} alt="pic" />
          <div className="flex flex-col justify-center items-center mt-4">
            <h2 className='text-blue-700 font-bold text-xl'>{book.author}</h2>
            <h3 className='text-lg'>{book.title}</h3>
            <p className='font-bold text-red-500'>{book.discountPrice}</p>
          </div>
        </div>)):<p className='text-2xl text-red-500'>Loading.....</p>}
      </div>
      <div className="text-center my-10">
        <Link to={'/books'} className='bg-black p-3 text-white font-black'>Explore More...</Link>
      </div>
      </section>
      <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40'>
        <div className="text-center">
          <h2 className='text-xl font-bold'>FEATURED AUTHORS</h2>
          <h3 className='text-xl'>Captivates with every word</h3>
          <p className='my-5 text-justify'></p>
          <p className=' text-justify'>Our Author Features include:</p>
          <p className='my-3 text-justify'><span className='font-black'>✨Author Profiles :</span>Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.
</p>
          <p className='my-3 text-justify'><span className='font-black'>
📖 Published Works :</span>Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options.</p>
          <p className='my-3 text-justify'><span className='font-black'> 
🎤 Interviews & Insights :</span>Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world.</p>


        </div>
        <div className="p-5 flex items-center justify-center">
          <img src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="author" />
        </div>
      </section>
              {/* TESTIMONIALS */}

      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-xl my-2'>See What Others Are Saying</h1>
        <div className="my-5 flex flex-col justify-center items-center">
          <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" alt="user" />
          <h3 className='my-3'>Luther King</h3>
          <p className='text-justify'>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
        </div>

      </section>
            <ToastContainer position="top-center" autoClose={2000} theme="colored" />

    </>
  )
}

export default Home
