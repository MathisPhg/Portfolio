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

module.exports = { getAll };
