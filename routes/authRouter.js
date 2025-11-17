
//EXTERNAL MODULE 
const express = require('express');
const authRouter = express.Router();

//LOCAL MODULE

const authControlleer = require("../controller/authcontrolle.js");

authRouter.get("/login", authControlleer.getLogin);
authRouter.post("/login", authControlleer.postLogin);
authRouter.post("/logout", authControlleer.postLogout);
authRouter.get("/signup", authControlleer.getSignup);
authRouter.post("/signup", authControlleer.postSignup);


module.exports = authRouter;