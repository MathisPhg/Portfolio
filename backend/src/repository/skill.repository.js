const Skill = require("../models/skill.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Skill`");
    return rows.map((row) => new Skill(row.id, row.Name));
}

async function getById(id) {
    const [rows] = await db.query("SELECT * FROM `Skill` WHERE id = ?", [id]);
    if (rows.length === 0) throw new Error("Aucune compétence trouvée");
    return new Skill(rows[0].id, rows[0].Name);
}

async function createSkill(skill) {
    const [result] = await db.query(
        "INSERT INTO `Skill` (id, Name) VALUES (NULL, ?)",
        [skill.name]
    );
    return getById(result.insertId);
}

async function updateSkill(skill, id) {
    const [result] = await db.query("UPDATE `Skill` SET Name = ? WHERE id = ?", [skill.name, id]);
    if (result.affectedRows === 0) throw new Error("Aucune compétence trouvée");
    return getById(id);
}

async function deleteSkill(id) {
    const [result] = await db.query("DELETE FROM `Skill` WHERE id = ?", [id]);
    if (result.affectedRows === 0) throw new Error("Aucune compétence trouvée");
    return getAll();
}

module.exports = { getAll, getById, createSkill, updateSkill, deleteSkill };
