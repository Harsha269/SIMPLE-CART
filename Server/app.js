const express = require('express')
require("dotenv").config()
const authRouter = require('./Routers/auth.route')
const cors = require ("cors")
// const jwtRouter = require('./Routers/jwt.route')
const cartRouter = require('./Routers/cart.route')


const app=express()
// app.get("/id", (request , response)=>{
//     const {id}=request.params()
//     return response.status(200).send({
//         message:id
//     })
// })

app.use(cors())
app.use(express.json())
app.use("/auth" ,authRouter)
// app.use("/jwt" ,jwtRouter)
app.use("/" ,cartRouter)

app.listen(process.env.PORT || 8082,()=>{
    console.log("Server is running");
    
})