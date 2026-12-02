const Category = require("../models/category.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Category`");
    return rows.map((row) => new Category(row.id, row.Name));
}

module.exports = { getAll };
