const express = require("express");
const skillController = require("../controllers/skill.controller");

const router = express.Router();

router.get("/", skillController.getAll);

module.exports = router;
