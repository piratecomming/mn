import mysql from "mysql2";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "11111111",
  database: "library_db"
}).promise();
pool.getConnection()
  .then(() => console.log("Database connected!"))
  .catch(err => console.error("DB connection error:", err));

export default pool;
