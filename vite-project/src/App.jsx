
import { BrowserRouter, Route, Routes } from "react-router"
import { Signup } from "./Pages/Signup"
import { Login } from "./Pages/Login"
import Homepage from "./Pages/Homepage"
import { Signupcart } from "./Pages/Signupcart"
import { Logincart } from "./Pages/Logincart"


export const App=()=>{
  
return <BrowserRouter>
<Routes>
  <Route path="/" >
  <Route path="/signup" Component={Signup}></Route>
  <Route path="/login" Component={Login}></Route>
  <Route path="/home" Component={Homepage}></Route>
  <Route path="/sign" Component={Signupcart}></Route>
  <Route path="/log" Component={Logincart}></Route>

  
  </Route>
</Routes>
</BrowserRouter>
}