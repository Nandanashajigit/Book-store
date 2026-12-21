import React, { useEffect, useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import {toast,ToastContainer} from 'react-toastify'
import { addBookAPI } from '../../services/allAPI.JS'
import useDebounce from '../../Hooks/useDebounce'
import { generateAbstractAPI } from '../../services/allAPI.JS'

function Uploadbook() {
  const[bookDetails,setBookDetails]=useState({
    title:"",author:"",pages:"",imageURL:"",price:"",discountPrice:"",abstract:"",publisher:"",isbn:"",language:"",category:"",uploadImages:[]
  })
const debouncedTitleSearch=useDebounce(bookDetails.title,1000)
    const[preview,setPreview]=useState("")
    const[previewlist,setPreviewList]=useState([])

      const handleImageUpload=(e)=>{
    const imgFile=e.target.files[0]
    const uploadBooksArray= bookDetails.uploadImages
    uploadBooksArray.push(imgFile)
      setBookDetails({...bookDetails,uploadImages:uploadBooksArray})
      const url=URL.createObjectURL(imgFile)
      setPreview(url)
      const demoPreviewList=previewlist
      demoPreviewList.push(url)
      setPreviewList(demoPreviewList)
      console.log(bookDetails)
    }
    const resetForm=()=>{
      setBookDetails({
    title:"",author:"",pages:"",imageURL:"",price:"",discountPrice:"",abstract:"",publisher:"",isbn:"",language:"",category:"",uploadImages:[]
  })
           setPreview("")
     setPreviewList("")

    }

    const handleAddBookDetails=async()=>{
      const{title,author,pages,imageURL,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages}=bookDetails
      if(!title
        || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length==0){
        toast.info("please fill missing fields")
      }else {
        // append formdata
        const reqBody=new FormData()
        for(let key in bookDetails){
          
          if(key!="uploadImages"){
            reqBody.append(key,bookDetails[key])
          }else{
            bookDetails.uploadImages.forEach(imageFile=>{ reqBody.append("uploadImages",imageFile)})
          }
        }
        
    // api call
    const result=await addBookAPI(reqBody)
    console.log(result)
    if(result.status==201){
      toast.success("Book details added")
      
    }
    else{
      toast.error(result.response)
    }
  }
  resetForm()
}
const generateAbstract=async()=>{
  console.log(debouncedTitleSearch)
  const result =await generateAbstractAPI(debouncedTitleSearch)
  console.log(result)
  setBookDetails({...bookDetails,abstract:result?.data?.content})
}
useEffect(()=>{
  if(debouncedTitleSearch){
    console.log("gemini api call")
    generateAbstract()
  }
},[debouncedTitleSearch])
  return (
    <div>
      <div className="p-10 my-20 mx-5 bg-gray-200">
        <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>
        <div className="md:grid grid-cols-2 mt-10 w-full">
          <div className="px-3">
<div className="mb-3">
  <input value={bookDetails.title}  onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.author}  onChange={e=>setBookDetails({...bookDetails,author:e.target.value})} type="text" placeholder=' Author' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.imageURL}  onChange={e=>setBookDetails({...bookDetails,imageURL:e.target.value})} type="text" placeholder=' Book Cover Image URL' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.pages} onChange={e=>setBookDetails({...bookDetails,pages:e.target.value})} type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.price} onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.discountPrice} onChange={e=>setBookDetails({...bookDetails,discountPrice:e.target.value})} type="text" placeholder='Discount Price' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <textarea value={bookDetails.abstract} onChange={e=>setBookDetails({...bookDetails,abstract:e.target.value})} type="text" placeholder=' Abstract' rows={'5'} className='w-full p-2 rounded bg-white' />
</div>
          </div>
          <div className="px-3">
<div className="mb-3">
  <input value={bookDetails.publisher} onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input  value={bookDetails.isbn} onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})} type="text" placeholder=' ISBN' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.language} onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} type="text" placeholder='Language' className='w-full p-2 rounded bg-white' />
</div>
<div className="mb-3">
  <input value={bookDetails.category} onChange={e=>setBookDetails({...bookDetails,category:e.target.value})} type="text" placeholder='Category' className='w-full p-2 rounded bg-white' />
</div>
{/* upload book images */}
<div className="mb-3 flex justify-center items-center mt-10">
  <label htmlFor="bookImages">
    <input onChange={e=>handleImageUpload(e)} type="file" id='bookImages' hidden />
    <img width={'200px'} height={'200px'} src={preview?preview:"https://www.pngall.com/wp-content/uploads/2/Upload-Transparent.png"} alt="book file not found" />
  </label>
</div>
{/* display uploaded images */}
{
  preview &&
  <div className='flex justify-center items-center'>
{
  previewlist?.map((imageURL,index)=>(
    <img key={`${imageURL}-${index}`} width={'70px'} height={'70px'} className='mx-2' src={imageURL} alt="Book image not found" />
  ))
}{
  previewlist.length <3 &&
  <label htmlFor='bookUpload'>
    <input onChange={e=>handleImageUpload(e)} type="file" id='bookUpload' hidden />
    <FaPlus className='text-3xl ms-2'/>
  </label>
}
  </div>
}
          </div>
        </div>
        {/* reset & add button */}
        <div className="flex md:justify-end justify-center w-full p-3 mt-8">
          <button onClick={resetForm} className='bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white'>RESET</button>
          <button onClick={handleAddBookDetails} className='bg-blue-600 text-white py-2 px-3 rounded ms-5 hover:text-blue-600 hover:bg-white'>ADD BOOK DETAILS</button>
        </div>
{/* toaster */}
      <ToastContainer position='top-right' autoClose={3000} theme='colored'/>



      </div>

    </div>
  )
}

export default Uploadbook
