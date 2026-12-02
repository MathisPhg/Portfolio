const express = require("express");
const messageController = require("../controllers/message.controller");

const router = express.Router();

router.get("/", messageController.getAll);

module.exports = router;
