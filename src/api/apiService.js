import axiosInstance from "./axiosInstance";

const apiService = async (httpMethod, url, reqBody,reqHeaders) => {
    const reqConfig={
        method:httpMethod,
        url,
        data:reqBody,
        headers:reqHeaders
    }
    try {
       const response = await axiosInstance(reqConfig)
       return response
    } catch (err) {
        console.log(err)
        return err
    }
};

// can give key value pairs as a constant within{}
export default apiService;