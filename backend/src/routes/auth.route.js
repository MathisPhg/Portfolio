const express = require("express");
const authController = require("../controllers/auth.controller")
const isConnected = require("../middleware/isConnected")


const router = express.Router();

router.get("/me",isConnected, authController.getMe); // verif la session
router.post("/login", authController.login);
router.post("/logout",isConnected, authController.logout);


module.exports = router;
