const { Router } = require("express");

const jobRouter = Router();

jobRouter.get("/", (req, res) => res.send("All jobs"));
jobRouter.get("/:jobId", (req, res) => {
  const { jobId } = req.params;
  res.send(`Job ID: ${jobId}`)
} );

module.exports = jobRouter;
