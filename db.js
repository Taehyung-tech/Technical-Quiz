const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "",       // your MySQL password
  database: "quiz_db" // database name
});

db.connect((err) => {
  if (err) console.error("DB Connection Failed:", err);
  else console.log("MySQL Connected");
});

module.exports = db;
