
const db = require("../config/db");

// Get all students
exports.getStudents = (req, res) => {
    const sql = "SELECT * FROM students ORDER BY created_at DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json(result);
    });
};

// Add student
exports.addStudent = (req, res) => {
    const { name, email, course, year, status } = req.body;

    if (!name || !email || !course || !year) {
        return res.status(400).json({
            message: "Please provide all required fields"
        });
    }

    const sql = `
        INSERT INTO students (name, email, course, year, status)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, course, year, status || "Active"],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(201).json({
                message: "Student added successfully!",
                id: result.insertId
            });
        }
    );
};

// Update student
exports.updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, course, year, status } = req.body;

    if (!name || !email || !course || !year) {
        return res.status(400).json({
            message: "Please provide all required fields"
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, course = ?, year = ?, status = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [name, email, course, year, status || "Active", id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.status(200).json({
                message: "Student updated successfully!"
            });
        }
    );
};

// Delete student
exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.status(200).json({
                message: "Student deleted successfully!"
            });
        }
    );
};
