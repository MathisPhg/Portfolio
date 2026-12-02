const Skill = require("../models/skill.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Skill`");
    return rows.map((row) => new Skill(row.id, row.Name));
}

module.exports = { getAll };
