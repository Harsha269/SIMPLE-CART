
const { request, response } = require("express");
const jwt = require("jsonwebtoken")

const createJwt = (request , response) =>{
    try {
        const token = jwt.sign({ sub :{ name :"Harsha" ,age: 22}} , "kyyehbjoofwbqcmcorpwvssaekrcgg" ,{
            expiresIn :"3d"

        });

        return response.status(200).send({
            message : "Token created successfuly " ,
            data : token
 })

    }catch(err){
        return response.status(500).send({
            message : "something went wrong"

        })
    }
}


const verifyJwt = (request , response)=>{
    try{
        const token = request.headers.authorization.split(" ")[1]
        const decoded = jwt.verify(token , "kyyehbjoofwbqcmcorpwvssaekrcgg")
        console.log(decoded);
        console.log(new Date(decoded.exp* 1000));
        }catch(err){
            return response.status(401).send({
                message : "Invalid token"

            })
        }
}

module.exports = { createJwt , verifyJwt}