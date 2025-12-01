const bcrypt=require("bcrypt");

let cart = [];
exports. addcart = (request , response)=>{
    const{id , name,description , price} = request.body;

    if(!id || !name || !description || !price){
        return response.status(400).send({
            message : " missing filelds required"
        })
    }
    const exitItem = cart.find((item)=>item.id == id)
    if(exitItem){
        exitItem.quantity +=1;

    }
    else{
        cart.push({id , name , description , price,quantity:1});
    }
    // return response.status(200).send({
        // message : "Added item to the cart"
        return response.status(200).json  ({cart});
    // })

}

exports.removecart=(request , response)=>{
    const {id} = request.body;
    if (!id) return res.status(400).send({ message: "Missing ID" });
    const index = cart.findIndex(item => item.id == id);
    if (index === -1) return res.status(404).send({ message: "Item not found" });
    
    cart.splice(index, 1);
    res.status(200).json({ cart });
}