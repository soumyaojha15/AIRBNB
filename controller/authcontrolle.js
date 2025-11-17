const { check, validationResult } = require('express-validator');
const User = require('../models/user');
const bcrypt = require('bcryptjs');


exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    pageTitle: "login",
    currentPage: "login",
    isLoogedIn: false,
    errors: [],
    oldInput: { email: "" },
    user: {},
  });
};

exports.getSignup = (req, res, next) => {
  res.render("auth/signup", {
    pageTitle: "signup",    
   currentPage: "signup",
    isLoogedIn: false,
    errors: [],
    oldInput: { firstname: "", lastname: "", email: "", userType: "" },
    user: {},
  });
};

exports.postLogin = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(422).render("auth/login", {
      pageTitle: "login", 
      currentPage: "login",
      isLoogedIn: false,
      errors: ["user does not exist"],  
      oldInput: { email },
    user: {},
    });
  }

  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) {
    return res.status(422).render("auth/login", {
      pageTitle: "login",
      currentPage: "login",
      isLoogedIn: false,
      errors: ["Invalid email or password"],
      oldInput: { email, password },
    user: {},
    });
  }

  req.session.isLoogedIn = true;
  req.session.user = user;
  await req.session.save();
  res.redirect("/");
}

exports.postSignup = [
  check("firstname")
    .trim()
    .isLength({ min: 4 })
    .withMessage("First Name must be at least 4 characters long")
    .matches(/^[A-Za-z]+$/)
    .withMessage("First Name must contain only alphabetic characters"),
  
  check("lastname")
    .matches(/^[A-Za-z]*$/)
    .withMessage("Last Name must contain only alphabetic characters"),
  
  check("email")
    .isEmail()
    .withMessage("Email is not valid")
    .normalizeEmail(),
  
  check("password") 
    .isLength({ min: 4 })
    .withMessage("Password must be at least 4 characters long")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[@#$&*]/)
    .withMessage("Password must contain at least one special character")
    .trim(),
  
  check("confirmpassword")
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
  
  check("userType")
    .notEmpty()
    .withMessage("please select a user type")
    .isIn(["guest", "host"])
    .withMessage("Invalid user type"),
  
  check("terms")
    .notEmpty()
    .withMessage("please accept the terms and conditions")
    .custom((value, { req }) => {
      if (value !== "on") {
        throw new Error("please accept the terms and conditions");
      }
      return true;
    }),

  (req, res, next) => {
    const { firstname, lastname, email, password, userType } = req.body;
    const errors = validationResult(req);


    if (!errors.isEmpty()) {
      return res.status(422).render("auth/signup", {
        pageTitle: "signup",
        currentPage: "signup",
        isLoogedIn: false,
        errors: errors.array().map(err => err.msg),
        oldInput: { firstname, lastname, email, password, userType },
        user: {},
      });
    }

    bcrypt.hash(password, 12).then(hashedPassword => {
      const user = new User({ firstname, lastname, email, password: hashedPassword, userType });
      return user.save();
    }).then(() => {
      res.redirect("/login");
    }).catch(err => {
      return res.status(422).render("auth/signup", {
        pageTitle: "signup",
        currentPage: "signup",
        isLoogedIn: false,
        errors: [err.message],
        oldInput: { firstname, lastname, email, password, userType },
    user: {},
      });
    });

}];

exports.postLogout = (req, res, next) => {
  req.session.destroy(() => {
res.redirect("/login");
  })
  
}