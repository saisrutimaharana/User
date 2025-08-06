const express = require("express");
const { signup, login } = require("../controllers/authcontroller");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to the protected page!" });
});

module.exports = router;
