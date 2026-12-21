import apiService from "../api/apiService"

// registerAPI -called by auth component when register button clicked

export const registerAPI=async(userDetails)=>{
    return await apiService("POST","/register",userDetails)
}

// loginAPI -called by auth component when login button clicked

export const loginAPI=async(userDetails)=>{
    return await apiService("POST","/login",userDetails)
}

// googleLoginAPI -called by auth component when login button clicked

export const googleLoginAPI=async(userDetails)=>{
    return await apiService("POST","/google-login",userDetails)
}

// updateUserAPI -called by edit component when login button clicked

export const updateUserAPI=async(userId,userDetails)=>{
    return await apiService("PUT",`/update/${userId}`,userDetails)
}
// addBookAPI -called by uploadBook component when upload button clicked
export const addBookAPI=async(bookDetails)=>{
    return await apiService("POST",'/books',bookDetails)
}

// getHomeBooksAPI -called by home component when component loaded
export const getHomeBooksAPI=async()=>{
    return await apiService("GET",'/home-books',{})
}

// getAllBooksAPI -called by books component when component loaded
export const getAllBooksAPI=async(searchKey)=>{
    return await apiService("GET",`/all-books?search=${searchKey}`,{})
}


// getUserBooksAPI -called by bookstatus component when component loaded
export const getUserBooksAPI=async()=>{
    return await apiService("GET",'/user-books',{})
}

// getPurchasedBooksAPI -called by bookstatus component when component loaded
export const getPurchasedBooksAPI=async()=>{
    return await apiService("GET",'/purchased-books',{})
}

// deleteBooksAPI -called by bookstatus component when delete button clicked 
export const deleteBooksAPI=async(bookId)=>{
    return await apiService("DELETE",`/remove-books/${bookId}`,{})
}

// viewBooksAPI -called by bookstatus component when delete button clicked 
export const viewBooksAPI=async(bookId)=>{
    return await apiService("GET",`/view/${bookId}`,{})
}

// adminAllBooksAPI -called by admin component when loaded 
export const adminAllBooksAPI=async()=>{
    return await apiService("GET",`/admin/all-books`,{})
}

// admin get all users API -called by admin component when loaded 

export const adminAllUsersAPI = async () => {
    return await apiService("GET", "/admin/all-users")
}

// Books Status API -called by admin component when loaded 

export const booksStatusAPI = async (bookId) => {
    return await apiService("PUT", `/books-status/${bookId}`,{})
}

// buyBookAPI -called by view component when buy button clicked 

export const buyBookAPI = async (bookId) => {
    return await apiService("PUT", `/book/buy/${bookId}`,{})
}


// generateAbstractAPI -called by upload component when title typed 

export const generateAbstractAPI = async (title) => {
    return await apiService("POST", `/generate-ai`,{title})
}