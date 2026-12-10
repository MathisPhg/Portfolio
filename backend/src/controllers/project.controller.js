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

async function getById(req, res) {
    try {
        res.json(await ProjectRepo.getById(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun projet trouvé" ? 404 : 500).json({ message: error.message });
    }
}

async function getByCategory(req, res) {
    try {
        res.json(await ProjectRepo.getByCategory(req.params.id));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function getBySkill(req, res) {
    try {
        res.json(await ProjectRepo.getBySkill(req.params.id));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function searchProject(req, res) {
    try {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        res.json(await ProjectRepo.searchProject(req.query.q || "", page));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function createProject(req, res) {
    try {
        res.status(201).json(await ProjectRepo.createProject(req.body));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function updateProject(req, res) {
    try {
        res.json(await ProjectRepo.updateProject(req.body, req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun projet trouvé" ? 404 : 500).json({ message: error.message });
    }
}

async function deleteProject(req, res) {
    try {
        res.json(await ProjectRepo.deleteProject(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun projet trouvé" ? 404 : 500).json({ message: error.message });
    }
}

module.exports = { getAll, getById, getByCategory, getBySkill, searchProject, createProject, updateProject, deleteProject };
