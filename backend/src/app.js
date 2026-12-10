const cors = require("cors");
const express = require("express");
const router = express();
const profilRoutes = require("./routes/profil.route");
const categoryRoutes = require("./routes/category.route");
const messageRoutes = require("./routes/message.route");
const pictureRoutes = require("./routes/picture.route");
const projectRoutes = require("./routes/project.route");
const skillRoutes = require("./routes/skill.route");
const userRoutes = require("./routes/user.route");
const authRoutes= require("./routes/auth.route");



router.use(express.json());

router.use(cors({   
    origin: "http://localhost:5173"
}));


router.use("/profil", profilRoutes);
router.use("/category", categoryRoutes);
router.use("/message", messageRoutes);
router.use("/picture", pictureRoutes);
router.use("/project", projectRoutes);
router.use("/skill", skillRoutes);
router.use("/user", userRoutes);
router.use("/auth", authRoutes);
    
router.listen(3000, () => {
    console.log("Serveur démarré sur http://localhost:3000");
});


