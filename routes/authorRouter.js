const { Router } = require("express");

const jobAuthorRouter = Router();

jobAuthorRouter.get("/", (req, res) => {
  res.send("All authors");
})

jobAuthorRouter.get("/:authorId", (req, res) => {
  const { authorId } = req.params;
  res.send(`Author Id for this job is: ${authorId}`);
})

module.exports = jobAuthorRouter;
