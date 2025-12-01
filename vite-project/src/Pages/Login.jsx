import { useState } from "react"
import { api } from "../axios";
// import axios from "axios";
import { useNavigate } from "react-router";
import { cookie } from "../lib/cookie";
import { toast } from "react-toastify";

export const Login =()=>{

    const[loginData , setLoginData] = useState({
        email: "",
        password:""
    });
    const navigate = useNavigate()

    const handleSubmit = async(event) =>{
        event.preventDefault();
        
        try{
            // const response = await axios.post("http://localhost:8082/auth/login" ,loginData)
            const {data} = await api.get("/auth" , {
                params : loginData
            })

            cookie.set(data.token)
            return navigate("/home")


        
        // console.log(response.data);
        } catch (err){
            // console.log(err.response);
            return  toast.error(err.response?.data.message || err.message || "Something went wrong")
            
        }
         }
            
         
         const handleChange = event=>{
            const {name , value} = event.target;
            setLoginData ({...loginData,[name]: value })
         }     

    return <>
    <div>
        <div className="d-flex align-items-center flex-column">
            <h2>LOGIN</h2>
    <form  onSubmit={handleSubmit} className="d-flex flex-column gap-2 w-100"style={{ maxWidth: "450px" }} >
        <label>Email</label>
        <input onChange={handleChange} name="email" autoComplete="email" value={loginData.email} type="text"/>

        <label>Password</label>
        <input onChange={handleChange}   name="password" autoComplete="new-password" value={loginData.password} type="password"/>

        <button className="btn btn-secondary">Login</button>
    </form>

        </div>
    </div>
    
    </>

}