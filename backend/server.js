const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.json({ message: "Internship Board API is running!" });
});

// GET all internships
app.get("/api/internships", (req, res) => {
    const records = db.prepare(
        "SELECT * FROM internships"
    ).all();

    res.json(records);
});

// GET internship by ID
app.get("/api/internships/:id", (req, res) => {
    const record = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!record) {
        return res.status(404).json({
            error: "Internship not found"
        });
    }

    res.json(record);
});

// POST - Create internship
app.post("/api/internships", (req, res) => {
    const { id, title, domain, mode, duration_weeks, applications_open } = req.body;

    if (!id || !title || !domain || !mode ||
        !Number.isInteger(duration_weeks) || duration_weeks <= 0 ||
        ![0, 1].includes(applications_open)) {
        return res.status(400).json({
            error: "Invalid or missing internship details"
        });
    }

    try {
        db.prepare(`
            INSERT INTO internships
            (id, title, domain, mode, duration_weeks, applications_open)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(id, title, domain, mode, duration_weeks, applications_open);

        res.status(201).json({
            message: "Internship created successfully"
        });
    } catch (error) {
        res.status(409).json({ error: "Internship ID already exists" });
    }
});

// PUT - Update internship
app.put("/api/internships/:id", (req, res) => {
    const { title, domain, mode, duration_weeks, applications_open } = req.body;

    if (!title || !domain || !mode ||
        !Number.isInteger(duration_weeks) || duration_weeks <= 0 ||
        ![0, 1].includes(applications_open)) {
        return res.status(400).json({
            error: "Invalid or missing internship details"
        });
    }

    const result = db.prepare(`
        UPDATE internships
        SET title = ?, domain = ?, mode = ?,
            duration_weeks = ?, applications_open = ?
        WHERE id = ?
    `).run(title, domain, mode, duration_weeks, applications_open, req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Internship not found"
        });
    }

    res.json({ message: "Internship updated successfully" });
});

// DELETE - Delete internship
app.delete("/api/internships/:id", (req, res) => {
    const result = db.prepare(
        "DELETE FROM internships WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Internship not found"
        });
    }

    res.json({ message: "Internship deleted successfully" });
});

// Handle invalid JSON
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({ error: "Invalid JSON" });
    }
    next(err);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});