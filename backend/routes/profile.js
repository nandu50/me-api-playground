const express = require("express");
const router = express.Router();
const db = require("../db");

// GET profile
router.get("/profile", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM profile LIMIT 1");
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET projects by skill
router.get("/projects", async (req, res) => {
  const { skill } = req.query;

  if (!skill) {
    return res.status(400).json({ error: "skill query param required" });
  }

  try {
    const query = `
      SELECT p.*
      FROM projects p
      JOIN project_skills ps ON p.id = ps.project_id
      JOIN skills s ON ps.skill_id = s.id
      WHERE s.name = $1
    `;
    const result = await db.query(query, [skill]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all skills
router.get("/skills/top", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM skills");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
