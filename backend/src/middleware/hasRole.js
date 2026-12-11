function hasRole(...roles) {
    return (req, res, next) => {

        if (!req.session.user) {
            return res.sendStatus(401);
        }

        if (!roles.includes(req.session.user.role)) {
            return res.sendStatus(403);
        }

        next();
    };
}

module.exports = hasRole