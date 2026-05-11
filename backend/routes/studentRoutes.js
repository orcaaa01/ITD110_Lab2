const express = require('express');
const router = express.Router();
const {
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// Pre-hook middleware — runs before create and update
const validateStudent = (req, res, next) => {
    const { name, email, studentID, course, gpa } = req.body;

    // Validation: check required fields
    if (!name || !email || !studentID || !course || gpa === undefined) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    // Validation: GPA must be between 0 and 4
    const gpaValue = parseFloat(gpa);
    if (isNaN(gpaValue) || gpaValue < 0 || gpaValue > 4) {
        return res.status(400).json({ message: 'GPA must be between 0 and 4' });
    }

    // Sanitization: trim whitespace and lowercase email
    req.body.name = name.trim();
    req.body.email = email.toLowerCase().trim();
    req.body.studentID = studentID.trim();
    req.body.course = course.trim();
    req.body.gpa = gpaValue;

    next(); // Pass to controller
};

router.route('/')
    .get(getStudents)
    .post(validateStudent, createStudent);

router.route('/:id')
    .get(getStudent)
    .put(validateStudent, updateStudent)
    .delete(deleteStudent);

module.exports = router;
