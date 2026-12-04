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

async function updateProfil(req,res) {
    try {
        const profil = await ProfilRepo.updateProfil(req.body)
        res.json(profil);
    } catch {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}


module.exports = { getAll, updateProfil };