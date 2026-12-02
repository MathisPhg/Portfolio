class Message {
    constructor(id, name_sender, email_sender, object, message, send_at) {
        this.id = id;
        this.name_sender = name_sender;
        this.email_sender = email_sender;
        this.object = object;
        this.message = message;
        this.send_at = send_at;
    }

    getId() {
        return this.id;
    }

    getNameSender() {
        return this.name_sender;
    }

    getEmailSender() {
        return this.email_sender;
    }

    getObject() {
        return this.object;
    }

    getMessage() {
        return this.message;
    }

    getSendAt() {
        return this.send_at;
    }

    setNameSender(name_sender) {
        this.name_sender = name_sender;
    }

    setEmailSender(email_sender) {
        this.email_sender = email_sender;
    }

    setObject(object) {
        this.object = object;
    }

    setMessage(message) {
        this.message = message;
    }

    setSendAt(send_at) {
        this.send_at = send_at;
    }
}

module.exports = Message;
