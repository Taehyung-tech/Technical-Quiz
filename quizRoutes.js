const express = require("express");
const router = express.Router();
const db = require("../db");

/* ============================
   SAVE PARTICIPANT (WITH USER ID)
============================ */
router.post("/quiz/participant", (req, res) => {
  const { userId, name, college, place } = req.body;

  if (!userId || !name || !college || !place) {
    return res.status(400).send("All fields required");
  }

  const sql = `
    INSERT INTO participants
    (user_id, name, college, place, start_time)
    VALUES (?, ?, ?, ?, NOW())
  `;

  db.query(sql, [userId, name, college, place], (err, result) => {
    if (err) {
      console.error("Insert participant error:", err);
      return res.status(500).send("Database error");
    }

    res.json({
      id: result.insertId,
      userId,
      name,
      college,
      place
    });
  });
});

/* ============================
   SAVE QUIZ RESULT
============================ */
router.post("/quiz/submit", (req, res) => {
  const { participantId, score, totalTime } = req.body;

  if (!participantId) {
    return res.status(400).send("Participant ID missing");
  }

  const sql = `
    UPDATE participants
    SET score = ?, total_time = ?, end_time = NOW()
    WHERE id = ?
  `;

  db.query(sql, [score, totalTime, participantId], (err) => {
    if (err) {
      console.error("Save quiz error:", err);
      return res.status(500).send("Failed to save quiz result");
    }

    res.json({ message: "Quiz result saved" });
  });
});

/* ============================
   STAFF VIEW
============================ */
router.get("/quiz/staff", (req, res) => {
  const sql = "SELECT * FROM participants ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch staff error:", err);
      return res.status(500).send("Database error");
    }

    res.json(results);
  });
});

module.exports = router;
