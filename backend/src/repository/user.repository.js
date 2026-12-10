const User = require("../models/user.model");
const db = require("../config/database");

async function getAll() {
    const [results] = await db.query("SELECT * FROM `User`");
    return results.map((result) => new User(result.id, result.name, user.password, result.role));
}

async function getById(id) {
    const [results] = await db.query("SELECT * FROM `User` WHERE id = ?", [id]);
    if (results.length === 0) throw new Error("Aucun utilisateur trouvé");
    return new User(results[0].id, results[0].name, results[0].password, results[0].role);
}

async function getByName(name) {
    const [results] = await db.query("SELECT * FROM `User` WHERE name = ?", [name]);
    if (results.length === 0) throw new Error("Aucun utilisateur trouvé");
    return new User(results[0].id, results[0].name, results[0].password, results[0].role);
}

async function searchUser(query) {
    const [results] = await db.query(
        "SELECT id, name, role FROM `User` WHERE name LIKE ? OR role LIKE ?",
        [`%${query}%`, `%${query}%`]
    );
    return results.map((result) => new User(result.id, result.name, result.role));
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

module.exports = { getAll, getById, getByName, searchUser, createUser, updateUser, deleteUser };
