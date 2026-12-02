const Profil = require("../models/profil.model");
const db = require("../config/database");


async function getAll() {
    
    const [rows] = await db.query(
        "SELECT * FROM `Profil` WHERE id = 1"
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

module.exports = {getAll,}
