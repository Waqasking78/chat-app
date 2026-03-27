const express = require("express");
const router = express.Router();
const User = require("../models/User");
const passport = require("passport");

router.get("/login", (req, res) => {
    res.render("auth/login", {title: "Login"});
});

router.get("/register", (req, res) => {
    res.render("auth/register", {title: "Register"});
});

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      req.flash("error", "All fields required")
      return res.redirect("/register")
    }

    const user = new User({ username, email });

    await User.register(user, password);

    req.login(user, (err) => {
      if (err) {
        req.flash("error", "Something went wrong, Failed to Login in.")
        return res.status(500).send(err.message);
      }

      req.flash("success", "Registered Successfully.")
      return res.redirect("profile");

    });

  } catch (err) {
    if(err.code === 11000){
      req.flash("error", "User with the given Email already registered.")
      return res.redirect("/register");
    } else {
      req.flash("error", err.message)
      return res.redirect("/register");
    }
  }
});

router.post("/login", passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true
}), (req, res) => {
  req.flash("success", "Login Successfully")
  res.redirect("profile")
});

router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      req.flash("error", "Something went wrong. Unable to logout")
      return res.redirect("/profile")
    }
    req.flash("success", "Logout Successfully")
    res.redirect("/login");
  });
});
module.exports = router;