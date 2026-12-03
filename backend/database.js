const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const db = new Database("internship-board.db");

db.pragma("foreign_keys = ON");

const sqlPath = path.join(__dirname, "internship-board-sample.sql");
const sql = fs.readFileSync(sqlPath, "utf8");

db.exec(sql.replace(
    /CREATE TABLE internships/g,
    "CREATE TABLE IF NOT EXISTS internships"
).replace(
    /CREATE TABLE applications/g,
    "CREATE TABLE IF NOT EXISTS applications"
));

console.log("Database connected successfully!");

module.exports = db;