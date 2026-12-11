const express = require("express");
const categoryController = require("../controllers/category.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")

const router = express.Router();

router.get("/", categoryController.getAll);
router.get("/:id", categoryController.getById);

router.post("/",isConnected,hasRole("Admin","Modérateur"), categoryController.createCategory);

router.put("/:id",isConnected,hasRole("Admin","Modérateur"), categoryController.updateCategory);

router.delete("/:id",isConnected,hasRole("Admin","Modérateur"), categoryController.deleteCategory);

module.exports = router;
