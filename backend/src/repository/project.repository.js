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

async function getById(id) {
    const [rows] = await db.query("SELECT * FROM `Project` WHERE id = ?", [id]);
    if (rows.length === 0) throw new Error("Aucun projet trouvé");
    const row = rows[0];
    return new Project(row.id, row.Name, row.Description, row.id_category);
}

async function getByCategory(id) {
    const [rows] = await db.query("SELECT * FROM `Project` WHERE id_category = ?", [id]);
    return rows.map((row) => new Project(row.id, row.Name, row.Description, row.id_category));
}

async function getBySkill(id) {
    const [rows] = await db.query(
        `SELECT p.* FROM Project p
         INNER JOIN Project_Skill ps ON ps.id_project = p.id
         WHERE ps.id_skill = ?`,
        [id]
    );
    return rows.map((row) => new Project(row.id, row.Name, row.Description, row.id_category));
}

async function searchProject(query, page = 1) {
    const limit = 20;
    const offset = (page - 1) * limit;
    const words = query.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
        const [rows] = await db.query(
            "SELECT * FROM `Project` LIMIT ? OFFSET ?",
            [limit, offset]
        );
        return rows.map((row) => new Project(row.id, row.Name, row.Description, row.id_category));
    }
    const conditions = words.map(() => "(Name LIKE ? OR Description LIKE ?)").join(" AND ");
    const values = words.flatMap((word) => [`%${word}%`, `%${word}%`]);
    const [rows] = await db.query(
        `SELECT * FROM Project WHERE ${conditions} LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );
    return rows.map((row) => new Project(row.id, row.Name, row.Description, row.id_category));
}

async function createProject(project) {
    const [result] = await db.query(
        "INSERT INTO `Project` (id, Name, Description, id_category) VALUES (NULL, ?, ?, ?)",
        [project.name, project.description, project.id_category]
    );
    return getById(result.insertId);
}

async function updateProject(project, id) {
    const [result] = await db.query(
        "UPDATE `Project` SET Name = ?, Description = ?, id_category = ? WHERE id = ?",
        [project.name, project.description, project.id_category, id]
    );
    if (result.affectedRows === 0) throw new Error("Aucun projet trouvé");
    return getById(id);
}

async function deleteProject(id) {
    const [result] = await db.query("DELETE FROM `Project` WHERE id = ?", [id]);
    if (result.affectedRows === 0) throw new Error("Aucun projet trouvé");
    return getAll();
}

module.exports = { getAll, getById, getByCategory, getBySkill, searchProject, createProject, updateProject, deleteProject };
