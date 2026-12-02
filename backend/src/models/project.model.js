class Project {
    constructor(id, name, description, id_category) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.id_category = id_category;
    }

    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    getDescription() {
        return this.description;
    }

    getIdCategory() {
        return this.id_category;
    }

    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setIdCategory(id_category) {
        this.id_category = id_category;
    }
}

module.exports = Project;
