import { useState } from "react"

export const Logincart =()=>{
    const[loginData , setLoginData] = useState({
        email : "" ,
        password : ""
    })

    const handleSubmit = async(event)=>{
        event.preventDefault();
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