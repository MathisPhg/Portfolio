
class Profil {

    constructor(id, name, description, email, phone, github, cv, id_picture) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.email = email;
        this.phone = phone;
        this.github = github;
        this.cv = cv;
        this.id_picture = id_picture;
    }

    // =============== Getters ===============
    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    getDescription() {
        return this.description;
    }

    getEmail() {
        return this.email;
    }

    getPhone() {
        return this.phone;
    }

    getGithub() {
        return this.github;
    }

    getCv() {
        return this.cv;
    }

    getIdPicture() {
        return this.id_picture;
    }

    // =============== Setters ===============
    
    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setEmail(email) {
        this.email = email;
    }

    setPhone(phone) {
        this.phone = phone;
    }

    setGithub(github) {
        this.github = github;
    }

    setCv(cv) {
        this.cv = cv;
    }

    setIdPicture(id_picture) {
        this.id_picture = id_picture;
    }

}

module.exports = Profil;