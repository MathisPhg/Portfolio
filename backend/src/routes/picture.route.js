const express = require("express");
const pictureController = require("../controllers/picture.controller");
const isConnected = require("../middleware/isConnected")
const hasRole = require("../middleware/hasRole")
const router = express.Router();

router.get("/", pictureController.getAll);
router.get("/project/:id", pictureController.getByProject);
router.get("/:id", pictureController.getById);

router.post("/",isConnected, hasRole("Admin","Moderateur"), pictureController.createPicture);
router.put("/:id",isConnected, hasRole("Admin","Moderateur"), pictureController.updatePicture);
router.delete("/:id",isConnected, hasRole("Admin","Moderateur"), pictureController.deletePicture);

module.exports = router;
