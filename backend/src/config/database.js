
const path = require("path");
const mysql = require("mysql2");

require("dotenv").config({
    path: path.resolve(__dirname, "../../.env")
});

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

module.exports = db.promise();
