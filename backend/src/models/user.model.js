class User {
    constructor(id, name, password, role) {
        this.id = id;
        this.name = name;
        this.password = password;
        this.role = role;
    }

    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    getPassword() {
        return this.password;
    }

    getRole() {
        return this.role;
    }

    setName(name) {
        this.name = name;
    }
    
    setPassword(password) {
        this.password = password;
    }

    setRole(role) {
        this.role = role;
    }

}

module.exports = User;
