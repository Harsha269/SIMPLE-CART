import { useState } from "react"
import { api } from "../axios"

import { cookie } from "../lib/cookie"
import { useNavigate } from "react-router"
import { toast } from "react-toastify"


export const Signup=()=>{

    const[regData, setRegData] = useState ({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })

    const navigate = useNavigate()

    const handleSubmit = async(event) =>{
        event.preventDefault();
        
        // const response = await axios.post("/auth" ,regData)
        // console.log(response.data);
        // const {data} = await api.post("/auth" ,regData )
        // cookie.set(data.token);

        try{
            const {data , status} = await api.post("/auth" ,regData)
            if( status==201){
                toast.success ("You have successfuly signed up")
                return navigate("/login")
            }
            return toast.error(data.message)
        }catch(error){
            return toast.error(error.response?.data.message || error.message || "Something went wrong")
        }
        
    }

         const handleChange = event=>{
            const {name , value} = event.target;
            setRegData ({...regData,[name]: value })
         }

return <>
<div>
    <div className="d-flex align-items-center flex-column">
        <h2>SIGN UP</h2>
        <form  onSubmit={handleSubmit}className="d-flex flex-column gap-2 w-100" style={{maxWidth:"450px"}}>
            <label>Name</label>
            <input onChange={handleChange} name="name" value={regData.name} type="text"></input>

            <label>Email</label>
            <input onChange={handleChange} name="email" autoComplete="email" value={regData.email} type="text"></input>

            <label>Password</label>
<input onChange={handleChange} name="password" autoComplete="new-password" value={regData.password} type="password"  />

<label>Confirm Password</label>
<input onChange={handleChange} name="confirmPassword" autoComplete="new-password"  value={regData.confirmPassword} type="password" />

            <button className="btn btn-secondary">Signup</button>
        </form>
    </div>
</div>

</>

}

