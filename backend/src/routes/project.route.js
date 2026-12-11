const express = require("express");
const projectController = require("../controllers/project.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")
const router = express.Router();

router.get("/", projectController.getAll);
router.get("/search", projectController.searchProject);
router.get("/category/:id", projectController.getByCategory);
router.get("/skill/:id", projectController.getBySkill);
router.get("/:id", projectController.getById);

router.post("/",isConnected,hasRole("Admin","Modérateur"), projectController.createProject);
router.put("/:id",isConnected,hasRole("Admin","Modérateur"), projectController.updateProject);
router.delete("/:id",isConnected,hasRole("Admin","Modérateur"), projectController.deleteProject);

module.exports = router;
