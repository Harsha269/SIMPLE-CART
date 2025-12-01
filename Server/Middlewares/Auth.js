const jwt = require("jsonwebtoken")
require("dotenv").config();


const Auth = async (request , response , next) =>{
    try{

        const bearerToken = request.headers.authorization
        if(!bearerToken){
            return response.status(401).send({
                message : "unauthorized"
             })
             }
             const[_ , token]= bearerToken.split(" ")
             if(!token){
                return response.status(401).send({
                    message : "unauthorized"

                })
             }
             try {
                const decoded = jwt.verify(token,process.env.JWT_KEY)
                if(!decoded){
                    return response.status(401).send({
                        message:"unauthorized"
                    })
                }
                next()
                
             } catch (err) {
                console.log("error happened")
                return response.status(401).send({
                    message:"unathorized"
                })
                }

            
    }catch(err){
        return response.status(500).send({
           message: err.message || "Internal server error"
        })
    }

}

module.exports = Auth