import axios from 'axios'

const axiosInstance = axios.create({
    // baseURL: "http://localhost:3000",
        baseURL: "https://book-server-1x3j.onrender.com",

    timeout: 10000
})
// response interceptors : Handling token by append header
axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)





// response interceptors : Handling Global/Common Errors

axiosInstance.interceptors.response.use(
    (response) => {
        console.log("Response received")
        return response
    },
    (error) => {
        if (error.response) {
            const status = error.response.status
            if (status === 401) {
                console.log("Unauthorised access - redirect to login page")
            } else if (status === 404) {
                console.log("API not found")
            } else if (status === 500) {
                console.log("Something went wrong... try again later!")
            }
        } else if (error.request) {
            console.log("No response from server")
        } else {
            console.log("Error: " + error.message)
        }
        return Promise.reject(error)
    }
)

export default axiosInstance