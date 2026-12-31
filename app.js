const express = require("express");
const path = require("node:path");

const app = express();

const jobRouter = require("./routes/jobRouter.js");
const indexRouter = require("./routes/indexRouter");
const authorRouter = require("./routes/authorRouter");

app.use("/", indexRouter);
app.use("/jobs", jobRouter);
app.use("/authors", authorRouter);


app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
} );

const PORT = 3000;

app.listen(PORT, (error) => {
  // Don't silently fail, give hint for why failing
  if (error) {
    throw error;
  }
  console.log(`port running on localhost:${PORT}!`);
});
