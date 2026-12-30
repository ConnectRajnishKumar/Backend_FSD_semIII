const Student = require('../models/Student');

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function getStudents(req, res, next) {
  try {
    const { search = '', department = '', semester = '', sort = 'rollno' } = req.query;
    const filter = {};

    if (department.trim()) {
      filter.department = department.trim();
    }

    if (semester !== '') {
      const parsedSem = Number(semester);
      if (Number.isInteger(parsedSem) && parsedSem >= 1 && parsedSem <= 12) {
        filter.semester = parsedSem;
      }
    }

    if (search.trim()) {
      const safePattern = new RegExp(escapeRegex(search.trim()), 'i');
      const numericSearch = Number(search.trim());
      const orClauses = [
        { name: safePattern },
        { email: safePattern },
        { department: safePattern },
        { course: safePattern }
      ];
      if (Number.isInteger(numericSearch) && numericSearch > 0) {
        orClauses.push({ rollno: numericSearch });
      }
      filter.$or = orClauses;
    }

    const allowedSorts = {
      rollno: { rollno: 1 },
      '-rollno': { rollno: -1 },
      name: { name: 1 },
      '-createdAt': { createdAt: -1 },
      semester: { semester: 1, rollno: 1 }
    };
    const sortSpec = allowedSorts[sort] || allowedSorts.rollno;

    const students = await Student.find(filter).sort(sortSpec);
    return res.status(200).json({ count: students.length, students });
  } catch (err) {
    return next(err);
  }
}

async function getStudentStats(req, res, next) {
  try {
    const [summary] = await Student.aggregate([
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                totalStudents: { $sum: 1 },
                avgSemester: { $avg: '$semester' },
                departments: { $addToSet: '$department' },
                courses: { $addToSet: '$course' }
              }
            }
          ],
          byDepartment: [
            { $group: { _id: '$department', count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } },
            { $project: { _id: 0, department: '$_id', count: 1 } }
          ],
          recent: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            { $project: { name: 1, email: 1, rollno: 1, department: 1, course: 1, semester: 1, createdAt: 1 } }
          ]
        }
      }
    ]);

    const totals = summary.totals[0] || {
      totalStudents: 0,
      avgSemester: 0,
      departments: [],
      courses: []
    };

    return res.status(200).json({
      totalStudents: totals.totalStudents,
      departmentCount: totals.departments.length,
      courseCount: totals.courses.length,
      avgSemester: totals.totalStudents ? Number(totals.avgSemester.toFixed(1)) : 0,
      byDepartment: summary.byDepartment,
      recent: summary.recent
    });
  } catch (err) {
    return next(err);
  }
}

async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return next(err);
  }
}

async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.validatedBody);
    return res.status(201).json(student);
  } catch (err) {
    return next(err);
  }
}

async function updateStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.validatedBody, {
      new: true,
      runValidators: true
    });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return next(err);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json({
      message: 'Student deleted successfully',
      deletedId: req.params.id
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
