// server/routes/ml.routes.js
// const express = require("express");
const axios = require("axios");
// const router = express.Router();
module.exports = (app) => {
app.post("/recommend", async (req, res) => {
  try {
    const mlResponse = await axios.post(
      "http://localhost:5000/recommend",
      req.body
    );

    res.status(200).json(mlResponse.data);
  } catch (error) {
    res.status(500).json({ error: "ML server error" });
  }
});
}
// module.exports = router;
