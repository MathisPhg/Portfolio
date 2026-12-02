const Message = require("../models/message.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Message`");
    return rows.map((row) => new Message(
        row.id,
        row.Name_sender,
        row.Email_sender,
        row.Object,
        row.Message,
        row.Send_at
    ));
}

module.exports = { getAll };
