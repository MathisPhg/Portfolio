const express = require("express");
const cors = require("cors");
const profilController = require("../controllers/profil.controller")
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")
const router = express.Router();

router.get("/", profilController.getAll);
router.put("/",isConnected, hasRole("Admin","Moderateur"), profilController.updateProfil)

module.exports = router;