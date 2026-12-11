const cors = require("cors");
const express = require("express");
const session = require("express-session");
const path = require("path");
const router = express();

// ================ Les Routes ================
const profilRoutes = require("./routes/profil.route");
const categoryRoutes = require("./routes/category.route");
const messageRoutes = require("./routes/message.route");
const pictureRoutes = require("./routes/picture.route");
const projectRoutes = require("./routes/project.route");
const skillRoutes = require("./routes/skill.route");
const userRoutes = require("./routes/user.route");
const authRoutes= require("./routes/auth.route");

router.use(express.json());

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});


router.use(session({
    name: "Session.ID",

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 2
    }
}));

router.use(cors({   
    origin: "http://localhost:5173",
    credentials: true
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


