const MessageRepo = require("../repository/message.repository");

async function getAll(req, res) {
    try {
        const messages = await MessageRepo.getAll();
        res.json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = { getAll };
