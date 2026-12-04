const express = require("express");
const messageController = require("../controllers/message.controller");

const router = express.Router();

router.get("/", messageController.getAll);
router.get("/search", messageController.searchMessage);
router.get("/:id", messageController.getById);

router.post("/", messageController.createMessage);

router.delete("/:id", messageController.deleteMessage);

module.exports = router;
