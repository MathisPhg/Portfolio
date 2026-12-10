const AuthService = require("../services/auth.service");

async function login(req, res) {
    try {
        const {name, password} = req.body

        const user = await AuthService.login(name, password);
        res.json({message: "connexion reussie", user});
    } catch (error) {
        res.status(500).json({
            error
        });
    }
}

module.exports = {login};