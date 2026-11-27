const ProfilModel = require("../models/profil.model")

async function getAll(req,res) {
    try {
        const profil = await ProfilModel.getAll()
        res.json(profil);
    } catch {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = {getAll,}