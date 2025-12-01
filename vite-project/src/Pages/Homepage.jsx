import { toast } from "react-toastify"
import { api } from "../axios"
import { cookie } from "../lib/cookie"

const Homepage=()=>{

    const handleClick = async () =>{
        try{
            const {data , status} = await api.get("/auth/check")
            if(status != 200) return toast.error(data.message)
                return toast.success(data.message)
        }
        catch(err){
            return toast.error(err.response?. data.message || err.message)
        }

    }


    const handleLogout = () => {
        try {
          cookie.remove();
          toast.success("Logged out successfully");
        } catch (err) {
          toast.error("Logout failed: " + (err.message || "Unknown error"));
        }
      };
      

 

    return <>
    <div className="d-flex justify-content-center m-4">
        <button className="btn btn-secondary m-3" onClick={handleClick}>Is authenticated </button>
        {/* <button className="btn btn-primary m-3" onClick={()=>cookie.remove()}>Logout </button> */}
        <button className="btn btn-primary m-3" onClick={handleLogout}>
        Logout </button>

    </div>
    
    </>

}

export default Homepage