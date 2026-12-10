const express = require("express");
const projectController = require("../controllers/project.controller");

const router = express.Router();

router.get("/", projectController.getAll);
router.get("/search", projectController.searchProject);
router.get("/category/:id", projectController.getByCategory);
router.get("/skill/:id", projectController.getBySkill);
router.get("/:id", projectController.getById);

router.post("/", projectController.createProject);
router.put("/:id", projectController.updateProject);
router.delete("/:id", projectController.deleteProject);

module.exports = router;
