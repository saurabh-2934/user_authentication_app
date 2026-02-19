const express = require("express");
const authorize = require("../middleware/check_auth");
const router = express.Router();

const {
  createUser,
  loginUser,
  refresh,
  logout,
  getUser,
} = require("../controllers/user.conroller");

router.post("/create", createUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.post("/refresh", refresh);
router.get("/profile", authorize, getUser);

module.exports = router;
