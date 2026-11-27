const db = require("../config/database")

class Profil {

    static async getAll() {
        const [Profil] = await db.query(
            "SELECT * FROM Profil"
        );

        return Profil;
    }

}

module.exports = Profil;