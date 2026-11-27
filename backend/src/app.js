const cors = require("cors");
const express = require("express");
const router = express();
const profilRoutes = require("./routes/profil.route")

router.use(cors({   
    origin: "http://localhost:5173"
}));

router.use("/profil", profilRoutes);

router.listen(3000, () => {
    console.log("Serveur démarré sur http://localhost:3000");
});