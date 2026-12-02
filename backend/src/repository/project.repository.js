const Project = require("../models/project.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Project`");
    return rows.map((row) => new Project(
        row.id,
        row.Name,
        row.Description,
        row.id_category
    ));
}

module.exports = { getAll };
