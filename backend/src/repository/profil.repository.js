const Profil = require("../models/profil.model");
const db = require("../config/database");


async function getAll() {
    
    const [rows] = await db.query(
        `SELECT * FROM Profil WHERE id = 1`
    );

    const result = rows[0];
    if (!result) {
        throw new Error("Aucun profil trouvé");
    }

    return new Profil(
        result.id,
        result.Name,
        result.Description,
        result.Email,
        result.Phone,
        result.Github,
        result.CV,
        result.Id_Picture
    );
}

async function updateProfil(profil) {
    const [result] = await db.query(
        `UPDATE Profil SET
            Name = ?,
            Description = ?,
            Email = ?,
            Phone = COALESCE(?, Phone),
            Github = ?,
            CV = ?,
            id_picture = ?
        WHERE id = 1`,
        [
            profil.name,
            profil.description,
            profil.email,
            profil.phone ?? null,
            profil.github,
            profil.cv,
            profil.id_picture
        ]
    );

    if (result.affectedRows === 0) {
        throw new Error("Aucun profil trouvé");
    }

    return getAll();
}

module.exports = {getAll, updateProfil}
