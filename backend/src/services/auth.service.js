const bcrypt = require("bcrypt");
const UserRepo = require("../repository/user.repository");

async function login(name, password) {
    const user = await UserRepo.getByName(name);

    if (!user) {
        throw new Error("Identifiants incorrects");
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
        throw new Error("Identifiants incorrects");
    }

    return user;
}

// async function register(name, password) {
//     const hash = await bcrypt.hash(password, 10);

//     return await UserRepository.create(name, hash);
// }

module.exports = {login};