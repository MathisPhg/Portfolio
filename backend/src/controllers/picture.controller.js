const PictureRepo = require("../repository/picture.repository");

async function getAll(req, res) {
    try {
        const pictures = await PictureRepo.getAll();
        res.json(pictures);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = { getAll };
