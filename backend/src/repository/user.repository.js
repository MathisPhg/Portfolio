const User = require("../models/user.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT id, name, role FROM `User`");
    return rows.map((row) => new User(row.id, row.name, row.role));
}

module.exports = { getAll };
