const Picture = require("../models/picture.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT * FROM `Picture`");
    return rows.map((row) => new Picture(row.id, row.Link, row.id_project));
}

async function getById(id) {
    const [rows] = await db.query("SELECT * FROM `Picture` WHERE id = ?", [id]);
    if (rows.length === 0) throw new Error("Aucune image trouvée");
    const row = rows[0];
    return new Picture(row.id, row.Link, row.id_project);
}

async function getByProject(id) {
    const [rows] = await db.query("SELECT * FROM `Picture` WHERE id_project = ?", [id]);
    return rows.map((row) => new Picture(row.id, row.Link, row.id_project));
}

async function createPicture(picture) {
    const [result] = await db.query(
        "INSERT INTO `Picture` (id, Link, id_project) VALUES (NULL, ?, ?)",
        [picture.link, picture.id_project ?? null]
    );
    return getById(result.insertId);
}

async function updatePicture(picture, id) {
    const [result] = await db.query(
        "UPDATE `Picture` SET Link = ?, id_project = ? WHERE id = ?",
        [picture.link, picture.id_project ?? null, id]
    );
    if (result.affectedRows === 0) throw new Error("Aucune image trouvée");
    return getById(id);
}

async function deletePicture(id) {
    const [result] = await db.query("DELETE FROM `Picture` WHERE id = ?", [id]);
    if (result.affectedRows === 0) throw new Error("Aucune image trouvée");
    return getAll();
}

module.exports = { getAll, getById, getByProject, createPicture, updatePicture, deletePicture };
