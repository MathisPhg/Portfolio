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

async function getById(req, res) {
    try {
        const id = req.params.id
        const categories = await CategoryRepo.getById(id);
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function createCategory(req, res) {
    try {
        const categories = await CategoryRepo.createCategory(req.body);
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function updateCategory(req, res) {
    try {
        const id = req.params.id
        const categories = await CategoryRepo.updateCategory(req.body, id);
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function deleteCategory(req, res) {
    try {
        const id = req.params.id
        const categories = await CategoryRepo.deleteCategory(id);
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = {getAll, getById, createCategory, updateCategory, deleteCategory };