const express = require("express");
const pictureController = require("../controllers/picture.controller");

const router = express.Router();

router.get("/", pictureController.getAll);
router.get("/project/:id", pictureController.getByProject);
router.get("/:id", pictureController.getById);

router.post("/", pictureController.createPicture);
router.put("/:id", pictureController.updatePicture);
router.delete("/:id", pictureController.deletePicture);

module.exports = router;
