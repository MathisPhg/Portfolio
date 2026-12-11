const AuthService = require("../services/auth.service");

async function login(req, res) {
    try {
        const {name, password} = req.body
        
        const user = await AuthService.login(name, password);

        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).json({
                    message: "Erreur de session"
                });
            }

            req.session.user = {
                id: user.id,
                email: user.email,
                role: user.role
            };

            req.session.save((err) => {
                if (err) {
                    return res.status(500).json({
                        message: "Erreur de session"
                    });
                }
                
                res.json({message: "connexion reussie", user});

            });
        });

    } catch (error) {
        res.status(500).json({
            error : "connexion impossible"
        });
    }
}

function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Erreur lors de la déconnexion"
            });
        }

        res.clearCookie("Session.ID");

        res.json({
            message: "Déconnexion réussie"
        });
    });
}

function getMe(req, res) { 
    res.json({
        user: req.session.user
    });
};

module.exports = {login, logout, getMe};