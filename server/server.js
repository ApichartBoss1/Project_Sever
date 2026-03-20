const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Database = require("better-sqlite3");

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// DATABASE
// =====================
const db = new Database("database.db");

// tables
db.prepare(
  `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT,
  role TEXT
)
`,
).run();

db.prepare(
  `
CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstName TEXT,
  lastName TEXT,
  studentId TEXT,
  number TEXT,
  file TEXT,
  score INTEGER,
  status TEXT DEFAULT 'pending'
)
`,
).run();

// create admin
const admin = db.prepare("SELECT * FROM users WHERE username='admin'").get();
if (!admin) {
  db.prepare(
    `
    INSERT INTO users (username,password,role)
    VALUES ('admin','1234','admin')
  `,
  ).run();
  console.log("✅ created admin: admin / 1234");
}

// =====================
// UPLOAD
// =====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

app.use("/uploads", express.static("uploads"));

// =====================
// TEST ROUTE
// =====================
app.get("/", (req, res) => {
  res.send("✅ API WORKING");
});

// =====================
// SUBMIT
// =====================
app.post("/submit", upload.single("file"), (req, res) => {
  try {
    const { firstName, lastName, studentId, number } = req.body;

    db.prepare(
      `
      INSERT INTO assignments (firstName,lastName,studentId,number,file)
      VALUES (?,?,?,?,?)
    `,
    ).run(firstName, lastName, studentId, number, req.file.filename);

    res.send("ok");
  } catch (err) {
    console.error("SUBMIT ERROR:", err);
    res.status(500).send("error");
  }
});

// =====================
// GET ALL
// =====================
app.get("/assignments", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM assignments").all();
    res.json(rows);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).send("error");
  }
});

// =====================
// SCORE
// =====================
app.get("/my-score/:studentId", (req, res) => {
  try {
    const id = req.params.studentId.trim();

    const data = db.prepare(
      `
      SELECT * FROM assignments
      WHERE TRIM(studentId) = ?
    `
    ).all(id);

    console.log("SEARCH:", id);
    console.log("RESULT:", data);

    res.json(data);
  } catch (err) {
    console.error("MY SCORE ERROR:", err);
    res.status(500).send("error");
  }
});

// =====================
// LOGIN
// =====================
app.post("/login", (req, res) => {
  try {
    const user = db
      .prepare(
        `
      SELECT * FROM users
      WHERE username=? AND password=?
    `,
      )
      .get(req.body.username, req.body.password);

    if (!user) return res.status(401).send("fail");

    res.json({ role: user.role });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).send("error");
  }
});

// =====================
// GET MY SCORE
// =====================
app.get("/my-score/:studentId", (req, res) => {
  try {
    const rows = db
      .prepare(
        `
      SELECT * FROM assignments WHERE studentId=?
    `,
      )
      .all(req.params.studentId);

    res.json(rows);
  } catch (err) {
    console.error("MY SCORE ERROR:", err);
    res.status(500).send("error");
  }
});

// =====================
// START SERVER
// =====================
app.listen(3001, () => {
  console.log("🚀 Server running on http://localhost:3001");
});
