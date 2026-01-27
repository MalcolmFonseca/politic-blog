const mariadb = require("mariadb");

const pool = mariadb.createPool({
  host: "localhost",
  user: "your_username",
  password: "your_password",
  database: "your_database",
  connectionLimit: 5,
  queueLimit: 0,
});

module.exports = pool;
