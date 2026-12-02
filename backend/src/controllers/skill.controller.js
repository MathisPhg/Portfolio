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

module.exports = { getAll };
