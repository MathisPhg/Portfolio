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

async function getById(req, res) {
    try {
        res.json(await PictureRepo.getById(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune image trouvée" ? 404 : 500).json({ message: error.message });
    }
}

async function getByProject(req, res) {
    try {
        res.json(await PictureRepo.getByProject(req.params.id));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function createPicture(req, res) {
    try {
        res.status(201).json(await PictureRepo.createPicture(req.body));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function updatePicture(req, res) {
    try {
        res.json(await PictureRepo.updatePicture(req.body, req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune image trouvée" ? 404 : 500).json({ message: error.message });
    }
}

async function deletePicture(req, res) {
    try {
        res.json(await PictureRepo.deletePicture(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune image trouvée" ? 404 : 500).json({ message: error.message });
    }
}

module.exports = { getAll, getById, getByProject, createPicture, updatePicture, deletePicture };
