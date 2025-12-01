import { useState } from "react"

export const Signupcart =()=>{
    const[regData , setRegData] = useState({
        name : "" ,
        email : "",
        password : "",
        confirmpassword:""
    })

    const handleSubmit = async(event) =>{
        event.preventDefault();
    }


    const  handleChange = event =>{
        const {name , value} = event.target
        setRegData ({...regData,[name]: value })

    }



    return <>

<div>
    <div className="d-flex align-items-center flex-column">
     <h2>SIGN UP</h2>
     <form  onSubmit={handleSubmit} className="d-flex flex-column gap-2 w-100" style={{maxWidth:"450px"}}>
     <label>Name</label>
     <input   onChange={handleChange} name="name" value={regData.name} type="text"></input>

     <label>Email</label>
    <input   onChange={handleChange} name="email" autoComplete="email" value={regData.email} type="text"></input>

  <label>Password</label>
<input  onChange={handleChange} name="password" autoComplete="new-password" value={regData.password} type="password"  />

<label>Confirm Password</label>
<input   onChange={handleChange} name="confirmPassword" autoComplete="new-password"  value={regData.confirmPassword} type="password" />

            <button className="btn btn-secondary">Signup</button>
        </form>
    </div>
</div>
    
    </>

}