const { Pool } = require("pg");

const pool = new Pool({
  host: "127.0.0.1",
  user: "postgres",
  password: "123456",
  database: "likeme",
  port: 5433, // deja 5433 si ese es tu puerto real
  allowExitOnIdle: true,
});

module.exports = pool;
