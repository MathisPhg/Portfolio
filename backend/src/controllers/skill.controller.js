const SkillRepo = require("../repository/skill.repository");

async function getAll(req, res) {
    try {
        const skills = await SkillRepo.getAll();
        res.json(skills);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function getById(req, res) {
    try {
        res.json(await SkillRepo.getById(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune compétence trouvée" ? 404 : 500).json({ message: error.message });
    }
}

async function createSkill(req, res) {
    try {
        res.status(201).json(await SkillRepo.createSkill(req.body));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function updateSkill(req, res) {
    try {
        res.json(await SkillRepo.updateSkill(req.body, req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune compétence trouvée" ? 404 : 500).json({ message: error.message });
    }
}

async function deleteSkill(req, res) {
    try {
        res.json(await SkillRepo.deleteSkill(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucune compétence trouvée" ? 404 : 500).json({ message: error.message });
    }
}

module.exports = { getAll, getById, createSkill, updateSkill, deleteSkill };
