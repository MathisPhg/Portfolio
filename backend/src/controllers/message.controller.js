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

async function getById(req, res) {
    try {
        const messages = await MessageRepo.getById(req.params.id);
        res.json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function searchMessage(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const offset = (page-1) * limit || 0;

        const q = req.query.q || "";

        const word = q.split(" ").filter(word => word.trim(""))

        const values = word.flatMap(word => [
            `%${word}%`,
            `%${word}%`,
            `%${word}%`
        ]); 

        const conditions = word.map(() => 
            "(Name_sender LIKE ? OR Message LIKE ? OR Object LIKE ?)"
        );

        const sql = `SELECT * FROM Message WHERE ${conditions.join("AND")} LIMIT ${limit} OFFSET ${offset} ORDER BY Send_at DESC`

        const messages = await MessageRepo.searchMessage(sql, values);

        res.json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function createMessage(req, res) {
    try {
        const messages = await MessageRepo.createMessage(req.body);
        res.json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

async function deleteMessage(req, res) {
    try {
        const messages = await MessageRepo.deleteMessage(req.params.id);
        res.json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
}

module.exports = {getAll, getById, searchMessage, createMessage, deleteMessage };
