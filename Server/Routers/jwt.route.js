const {Router} = require("express")
const contoller = require ("../Controllers/jwt.controller")
const jwtRouter = Router();
jwtRouter.post("/" , contoller.createJwt)
jwtRouter.get("/" , contoller.verifyJwt)


module.exports =jwtRouter;