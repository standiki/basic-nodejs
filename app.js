const express = require("express");
const path = require("node:path");

const app = express();

const PORT = 3000;

const jobRouter = require("./routes/jobRouter.js");
const indexRouter = require("./routes/indexRouter");
const authorRouter = require("./routes/authorRouter");

app.use("/", indexRouter);
app.use("/jobs", jobRouter);
app.use("/authors", authorRouter);


app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});

// Error handler middle - will catch only errors bubbling down from preceeding middleware functions
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
})

app.listen(PORT, (error) => {
  // Don't silently fail, give hint for why failing
  if (error) {
    throw error;
  }
  console.log(`port running on localhost:${PORT}!`);
});
