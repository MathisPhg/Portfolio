const Category = require("../models/category.model");
const db = require("../config/database");

async function getAll() {
    const [result] = await db.query("SELECT * FROM Category");
    return result.map((row) => new Category(row.id, row.Name));
}

async function getById(id) {
    const [result] = await db.query("SELECT * FROM Category WHERE id = ?", 
        [id]
    );
    return result.map((row) => new Category(row.id, row.Name));
}

async function createCategory(category) {
    const [result] = await db.query("INSERT INTO Category (id, Name) VALUES (NULL, ?);",
        [category.name]
    );
    return getById(result.insertId);
}

async function updateCategory(category, id) {
    const [result] = await db.query(
        `UPDATE Category SET Name = ? WHERE id = ?`,
        [
            category.name,
            id
        ]
    );

    if (result.affectedresult === 0) {
        throw new Error("Aucune Category trouvé");
    }

    return getById(id);
}

async function deleteCategory(id) {
    const [result] = await db.query(
        `DELETE FROM Category WHERE Category.id = ?`,
        [id]
    );

    if (result.affectedresult === 0) {
        throw new Error("Aucune Category trouvé");
    }

    return getAll();
}



module.exports = {getAll, getById, createCategory, updateCategory, deleteCategory };
