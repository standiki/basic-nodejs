const express = require("express");
const app = express();
const jobRouter = require("./routes/jobRouter.js");
const indexRouter = require("./routes/indexRouter");


const PORT = 3000;

app.use("/", indexRouter);
app.use("/jobs", jobRouter);

app.listen(PORT, (error) => {
  // Don't silently fail, give hint for why failing
  if (error) {
    throw error;
  }
  console.log(`port running on localhost:${PORT}!`);
});
