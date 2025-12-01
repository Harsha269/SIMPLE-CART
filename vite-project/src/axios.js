
import axios from "axios";
import { cookie } from "./lib/cookie";
export const api = axios.create({
    baseURL: "http://localhost:8082"


})

api.interceptors.request.use((config) =>{

    // config.headers.Authorization = `Bearer token` ;
    const token = cookie.get()
    console.log(token)
    config.headers.Authorization = `Bearer ${token}`
    
    return config ;
})
