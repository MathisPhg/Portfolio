class Picture {
    constructor(id, link, id_project) {
        this.id = id;
        this.link = link;
        this.id_project = id_project;
    }

    getId() {
        return this.id;
    }

    getLink() {
        return this.link;
    }

    getIdProject() {
        return this.id_project;
    }

    setLink(link) {
        this.link = link;
    }

    setIdProject(id_project) {
        this.id_project = id_project;
    }
}

module.exports = Picture;
