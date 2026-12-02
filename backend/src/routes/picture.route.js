const express = require("express");
const pictureController = require("../controllers/picture.controller");

const router = express.Router();

router.get("/", pictureController.getAll);

module.exports = router;
