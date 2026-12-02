const CategoryRepo = require("../repository/category.repository");

async function getAll(req, res) {
    try {
        const categories = await CategoryRepo.getAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = { getAll };