const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// PROTECTED ROUTE
router.get("/dashboard", authMiddleware, (req, res) => {

  res.json({
    message: "Welcome to dashboard",
    userId: req.userId
  });

});

module.exports = router;