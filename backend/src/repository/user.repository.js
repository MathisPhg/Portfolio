const User = require("../models/user.model");
const db = require("../config/database");

async function getAll() {
    const [rows] = await db.query("SELECT id, name, role FROM `User`");
    return rows.map((row) => new User(row.id, row.name, row.role));
}

async function getById(id) {
    const [rows] = await db.query("SELECT id, name, role FROM `User` WHERE id = ?", [id]);
    if (rows.length === 0) throw new Error("Aucun utilisateur trouvé");
    return new User(rows[0].id, rows[0].name, rows[0].role);
}

async function searchUser(query) {
    const [rows] = await db.query(
        "SELECT id, name, role FROM `User` WHERE name LIKE ? OR role LIKE ?",
        [`%${query}%`, `%${query}%`]
    );
    return rows.map((row) => new User(row.id, row.name, row.role));
}

async function createUser(user) {
    const [result] = await db.query(
        "INSERT INTO `User` (id, name, password, role) VALUES (NULL, ?, ?, ?)",
        [user.name, user.password, user.role]
    );
    return getById(result.insertId);
}

async function updateUser(user, id) {
    const [result] = await db.query(
        "UPDATE `User` SET name = ?, password = ?, role = ? WHERE id = ?",
        [user.name, user.password, user.role, id]
    );
    if (result.affectedRows === 0) throw new Error("Aucun utilisateur trouvé");
    return getById(id);
}

async function deleteUser(id) {
    const [result] = await db.query("DELETE FROM `User` WHERE id = ?", [id]);
    if (result.affectedRows === 0) throw new Error("Aucun utilisateur trouvé");
    return getAll();
}

module.exports = { getAll, getById, searchUser, createUser, updateUser, deleteUser };
