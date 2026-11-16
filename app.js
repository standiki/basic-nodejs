const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.sendFile("./views/index.html", { root: __dirname });
});

app.get("/about", (req, res) => {
  res.sendFile("./views/about.html", { root: __dirname });
});

app.get("/contact", (req, res) => {
  res.sendFile("./views/contact-me.html", { root: __dirname });
});

// redirects with a 304 status code if the requested URL is moved
app.get("/about-us", (req, res) => {
  res.redirect("/about");
});

// redirects with a 404 page if no route is found for the requested URL
app.use((req, res) => {
  res.status(404).sendFile("./views/404.html", { root: __dirname });
});

app.listen(PORT, (error) => {
  // Don't silently fail, give hint for why failing
  if (error) {
    throw error;
  }
  console.log(`port running on localhost:${PORT}!`);
});
