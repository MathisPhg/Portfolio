const ProjectRepo = require("../repository/project.repository");

async function getAll(req, res) {
    try {
        const projects = await ProjectRepo.getAll();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = { getAll };
