const { Router } = require("express");

const indexRouter = Router();
const path = require("node:path");

indexRouter.get("/", (req, res) => {
  res.sendFile("index.html", { root: path.join(__dirname, "../views/"), });
});

indexRouter.get("/about", (req, res) => {
  res.sendFile("about.html", { root: path.join(__dirname, "../views/"), });
});

indexRouter.get("/contact", (req, res) => {
  res.sendFile("contact-me.html", { root: path.join(__dirname, "../views/"), });});

// redirects with a 304 status code if the requested URL is moved
indexRouter.get("/about-us", (req, res) => {
  res.redirect("/about");
});

module.exports = indexRouter;
