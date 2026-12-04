const Message = require("../models/message.model");
const db = require("../config/database");

async function getAll() {
    const [result] = await db.query("SELECT * FROM Message ORDER BY Send_at DESC");
    return result.map((result) => new Message(
        result.id,
        result.Name_sender,
        result.Email_sender,
        result.Object,
        result.Message,
        result.Send_at
    ));
}

async function getById(id) {
    const [result] = await db.query("SELECT * FROM Message WHERE id = ?",
        [id]
    );

    if (result.affectedresult === 0) {
        throw new Error("Aucun message trouvé");
    }

    return result.map((result) => new Message(
        result.id,
        result.Name_sender,
        result.Email_sender,
        result.Object,
        result.Message,
        result.Send_at
    ));
}

async function searchMessage(sql, q) {

    const [result] = await db.query(sql, q);
    
    console.log(result)

    return result.map((result) => new Message(
        result.id,
        result.Name_sender,
        result.Email_sender,
        result.Object,
        result.Message,
        result.Send_at
    ));
}

async function createMessage(message) {
    const [result] = await db.query("INSERT INTO Message (id, Name_sender, Email_sender, Object, Message, Send_at) VALUES (NULL, ?, ?, ?, ?, CURRENT_TIMESTAMP)",
        [
            message.name_sender,
            message.email_sender,
            message.object,
            message.message,
        ]
    );
    return getById(result.insertId);
}

async function deleteMessage(id) {

    console.log("repo call")

    const [result] = await db.query("DELETE FROM Message WHERE id = ?",
        [id]
    );

    if (result.affectedresult === 0) {
        throw new Error("Aucun message trouvé");
    }

    return getAll()
}


module.exports = {getAll, getById, searchMessage, createMessage, deleteMessage };
