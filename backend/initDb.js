const pool = require("./db");

async function initDb() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS profile (
        id SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT,
        education TEXT,
        github TEXT,
        linkedin TEXT,
        portfolio TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS skills (
        id SERIAL PRIMARY KEY,
        name TEXT UNIQUE
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        title TEXT,
        description TEXT,
        link TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS project_skills (
        project_id INT REFERENCES projects(id) ON DELETE CASCADE,
        skill_id INT REFERENCES skills(id) ON DELETE CASCADE
      );
    `);

    console.log("✅ Render DB tables created");
  } catch (err) {
    console.error("❌ DB init error", err.message);
  }
}

initDb();
