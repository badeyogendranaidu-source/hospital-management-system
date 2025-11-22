const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Yogi@123",   // put your MySQL password
  database: "hospitaldb"
  
});

module.exports = db;
