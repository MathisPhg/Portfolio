const express = require("express");
const userController = require("../controllers/user.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")
const router = express.Router();

router.get("/",isConnected,hasRole("Admin"), userController.getAll);
router.get("/search",isConnected,hasRole("Admin"), userController.searchUser);
router.get("/:id",isConnected,hasRole("Admin"), userController.getById);

router.post("/",isConnected,hasRole("Admin"), userController.createUser);
router.put("/:id",isConnected,hasRole("Admin"), userController.updateUser);
router.delete("/:id",isConnected,hasRole("Admin"), userController.deleteUser);

module.exports = router;
