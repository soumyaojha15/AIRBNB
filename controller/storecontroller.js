
const Home = require("../models/home");
const User = require("../models/user");


exports.getHomes = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Homes Lists",
      currentPage: "Home",
      isLoogedIn: req.isLoogedIn,
      user: req.session.user,
    });
  });
};

exports.getIndex = (req, res, next) => {
  // console.log("session value",req.session);
  Home.find().then((registeredHomes) => {
    res.render("store/homeindex", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb",
      currentPage: "homeindex",
      isLoogedIn: req.isLoogedIn,
      user: req.session.user,
    });
  });
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "my bookings",
    currentPage: "bookings",
    isLoogedIn: req.isLoogedIn,
    user: req.session.user,
  });
};

exports.getfavList = async (req, res, next) => {
  const suerId = req.session.user._id;
  const user = await User.findById(suerId).populate('favourite');
   res.render("store/favourite-list", {
        favouriteHomes: user.favourite,
        pageTitle: "my Favourites",
        currentPage: "favouriteslist",
        isLoogedIn: req.isLoogedIn,
        user: req.session.user,
      });
  };


exports.postAddToFav = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId);
  if (!user.favourite.includes(homeId)) {
    user.favourite.push(homeId);
    await user.save();
  }
     res.redirect("/favourite-list");

};

exports.postRemoveFromfavourite = async (req, res, next) => {
  const homeId = req.params.homeId;
  const userId = req.session.user._id;
  const user = await User.findById(userId);
   if (user.favourite.map(id => id.toString()).includes(homeId)) {
    user.favourite = user.favourite.filter(fav => fav.toString() !== homeId);
    await user.save();
  }

      res.redirect("/favourite-list");
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then((home) => {
    if (!home) {
      res.redirect("/homes");
    } else {
      res.render("store/home-details", {
        home: home,
        pageTitle: "Homes Details",
        currentPage: "Home",
        isLoogedIn: req.isLoogedIn,
        user: req.session.user,
      });
    }
  });
};
