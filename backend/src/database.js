const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'chethan@321',
  database: 'people_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection().then((connection) => {
  console.log('Connected to MySQL database');
  connection.release();
}).catch((err) => {
  console.error('Error connecting to MySQL:', err.message);
});

module.exports = pool;
