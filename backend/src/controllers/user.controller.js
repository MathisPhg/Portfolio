const UserRepo = require("../repository/user.repository");

async function getAll(req, res) {
    try {
        const users = await UserRepo.getAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function getById(req, res) {
    try {
        res.json(await UserRepo.getById(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun utilisateur trouvé" ? 404 : 500).json({ message: error.message });
    }
}

async function searchUser(req, res) {
    try {
        res.json(await UserRepo.searchUser(req.query.q || ""));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function createUser(req, res) {
    try {
        res.status(201).json(await UserRepo.createUser(req.body));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
}

async function updateUser(req, res) {
    try {
        res.json(await UserRepo.updateUser(req.body, req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun utilisateur trouvé" ? 404 : 500).json({ message: error.message });
    }
}

async function deleteUser(req, res) {
    try {
        res.json(await UserRepo.deleteUser(req.params.id));
    } catch (error) {
        res.status(error.message === "Aucun utilisateur trouvé" ? 404 : 500).json({ message: error.message });
    }
}

module.exports = { getAll, getById, searchUser, createUser, updateUser, deleteUser };
