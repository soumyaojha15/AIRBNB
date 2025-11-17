
//EXTERNAL MODULE 
const express = require('express');
const storeRouter = express.Router();

//LOCAL MODULE
const storeControlleer = require("../controller/storecontroller");

storeRouter.get("/", storeControlleer.getIndex );
storeRouter.get("/homes", storeControlleer.getHomes );
storeRouter.get("/bookings", storeControlleer.getBookings);
storeRouter.get("/favourite-list", storeControlleer.getfavList );
storeRouter.get("/homes/:homeId", storeControlleer.getHomeDetails );
storeRouter.post("/favourite-list", storeControlleer.postAddToFav);
storeRouter.post('/favourite-list/delete/:homeId', storeControlleer.postRemoveFromfavourite);


module.exports = storeRouter;