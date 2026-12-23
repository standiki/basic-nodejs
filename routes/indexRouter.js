const { Router } = require("express");

const router = Router();

router.get("/", (req, res) => {
  res.sendFile("./views/index.html", { root: __dirname });
});

router.get("/about", (req, res) => {
  res.sendFile("./views/about.html", { root: __dirname });
});

router.get("/contact", (req, res) => {
  res.sendFile("./views/contact-me.html", { root: __dirname });
});

// redirects with a 304 status code if the requested URL is moved
router.get("/about-us", (req, res) => {
  res.redirect("/about");
});

// redirects with a 404 page if no route is found for the requested URL
router.use((req, res) => {
  res.status(404).sendFile("./views/404.html", { root: __dirname });
});

module.exports = router;
