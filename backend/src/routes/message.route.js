const express = require("express");
const messageController = require("../controllers/message.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")

const router = express.Router();

router.get("/",isConnected,hasRole("Admin","Moderateur"), messageController.getAll);
router.get("/search",isConnected,hasRole("Admin","Moderateur"), messageController.searchMessage);
router.get("/:id",isConnected,hasRole("Admin","Moderateur"), messageController.getById);

router.post("/", messageController.createMessage);

router.delete("/:id",isConnected,hasRole("Admin","Moderateur"), messageController.deleteMessage);

module.exports = router;
