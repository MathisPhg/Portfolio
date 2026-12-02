const ProfilRepo = require("../repository/profil.repository");

async function getAll(req,res) {
    try {
        const profil = await ProfilRepo.getAll()
        res.json(profil);
    } catch {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = {getAll,}