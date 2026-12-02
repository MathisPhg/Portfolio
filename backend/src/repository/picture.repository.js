const Picture = require("../models/picture.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Picture`");
    return rows.map((row) => new Picture(row.id, row.Link, row.id_project));
}

module.exports = { getAll };
