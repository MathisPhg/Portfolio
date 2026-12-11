function isConnected(req, res, next) {

    if (!req.session.user) {
        return res.status(401).json({
            message: "Non connecté"
        });
    }

    next();
}

module.exports = isConnected