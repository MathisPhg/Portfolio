const express = require("express");
const skillController = require("../controllers/skill.controller");

const router = express.Router();

router.get("/", skillController.getAll);
router.get("/:id", skillController.getById);

router.post("/", skillController.createSkill);
router.put("/:id", skillController.updateSkill);
router.delete("/:id", skillController.deleteSkill);

module.exports = router;
