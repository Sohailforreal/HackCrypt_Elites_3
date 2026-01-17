const mongoose = require('mongoose');
const Student = require('./models/Student');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_system';

const checkStudents = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        const count = await Student.countDocuments({ class: 'SE' });
        console.log(`Total SE Students: ${count}`);

        const divA = await Student.countDocuments({ class: 'SE', division: 'A' });
        console.log(`SE - A: ${divA}`);

        const countTE = await Student.countDocuments({ class: 'TE' });
        console.log(`Total TE Students: ${countTE}`);
        const countBE = await Student.countDocuments({ class: 'BE' });
        console.log(`Total BE Students: ${countBE}`);

        const exampleStudent = await Student.findOne({ class: 'TE', division: 'B' });
        if (exampleStudent) console.log('Sample TE-B Student:', exampleStudent.studentId);
        else console.log('No TE-B Student found!');

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkStudents();
