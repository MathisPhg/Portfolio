const express = require("express");
const cors = require("cors");
const profilController = require("../controllers/profil.controller")

const router = express.Router();

router.use(cors({
    origin: "http://localhost:5173"
}));
router.use(express.json());

router.get("/", profilController.getAll);

module.exports = router;