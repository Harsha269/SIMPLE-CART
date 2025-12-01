const express = require("express")
const router = express.Router();
const  contoller = require("../Controllers/cart.controller")
const cart = require("../Middlewares/cart")

const cartRouter = router;
cartRouter.post("/add", contoller.addcart)
cartRouter.get("remove",contoller.removecart)


module.exports=cartRouter;