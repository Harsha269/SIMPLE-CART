

const cart =(request , response , next) =>{
    const{id , name , description , price} = request.body;
    if(!id || !name || !description || !price){
        return response.status(200).send({
           message : "All fields are required" 
        })
    }
    next();
}

module.exports = cart