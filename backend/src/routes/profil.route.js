const express = require("express");
const cors = require("cors");
const profilController = require("../controllers/profil.controller")

const router = express.Router();

router.get("/", profilController.getAll);
router.put("/", profilController.updateProfil)

module.exports = router;