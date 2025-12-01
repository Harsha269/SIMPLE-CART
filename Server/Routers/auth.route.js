const {Router} = require ("express");
const controller = require ("../Controllers/auth.contoller");
const Auth = require("../Middlewares/auth");


const authRouter = Router();
authRouter.post("/", controller.signup)
authRouter.get("/" , controller.login)
authRouter.get("/check" ,Auth, controller.checkUser)

module.exports = authRouter;