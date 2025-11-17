
const Home = require("../models/home");
const fs = require("fs");

const registeredHomes = [];

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    registeredHomes: registeredHomes,
    pageTitle: "airbnb",
    currentPage: "addHome",
    editing: false,
    isLoogedIn: req.isLoogedIn,
    user: req.session.user,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";

  Home.findById(homeId).then((home) => {
    if (!home) {
      return res.redirect("/host/host-homelist");
    }
    res.render("host/edit-home", {
      registeredHomes: registeredHomes,
      pageTitle: "Edit Your Home",
      currentPage: "host-Home",
      editing: editing,
      home: home,
      isLoogedIn: req.isLoogedIn,
      user: req.session.user,
    });
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render("host/host-homelist", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes Lists",
      currentPage: "host-Home",
      isLoogedIn: req.isLoogedIn,
      user: req.session.user,
    });
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating,  description } = req.body;

  if (!req.file) {
    return res.status(422).send("Please upload a file");
  }

  const photo = req.file.path;

  const home = new Home({
    houseName,
    price,
    location,
    rating,
    photo,
    description,
  });
  home.save().then(() => {});

  res.redirect("/host/host-homelist");
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, description } =
    req.body;
  Home.findById(id)
    .then((home) => {
      home.houseName = houseName;
      home.price = price;
      home.location = location;
      home.rating = rating;
      home.description = description;

      if (req.file) { 
        fs.unlink(home.photo, (err) => {
          if (err) {
            console.log("Error while deleting", err);
          }
        });
        home.photo = req.file.path;
      }
      home
        .save()
        .then(() => {
        })
        .catch((err) => {
          console.log(" Error handling", err);
        });
      res.redirect("/host/host-homelist");
    })
    .catch((err) => {
      console.log("Error while finding home".err);
    });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  // console.log("came to delete", homeId);
  
  Home.findByIdAndDelete(homeId)
    .then((home) => {
      if (!home) {
        // console.log("Home not found");
        return res.redirect("/host/host-homelist");
      }

      // Delete the image file from uploads folder
      fs.unlink(home.photo, (err) => {
        if (err) {
          console.log("Failed to delete image:", err.message);
        } else {
          // console.log("Image file deleted");
        }
      });
    })
    .catch((error) => {
      console.log("Error While deleting", error);
    });
};
