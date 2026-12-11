const express = require("express");
const skillController = require("../controllers/skill.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")
const router = express.Router();

router.get("/", skillController.getAll);
router.get("/:id", skillController.getById);

router.post("/",isConnected,hasRole("Admin","Modérateur"), skillController.createSkill);
router.put("/:id",isConnected,hasRole("Admin","Modérateur"), skillController.updateSkill);
router.delete("/:id",isConnected,hasRole("Admin","Modérateur"), skillController.deleteSkill);

module.exports = router;
