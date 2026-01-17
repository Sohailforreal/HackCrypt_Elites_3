const mongoose = require('mongoose');
const Student = require('./models/Student');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_system';

const classes = ['SE', 'TE', 'BE'];
const divisions = ['A', 'B', 'C'];
const STUDENTS_PER_DIV = 30;

const seedStudents = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('📦 Connected to MongoDB');

        // Optional: Clear existing students to ensure clean state
        // await Student.deleteMany({});
        // console.log('🗑️  Cleared existing students');

        const students = [];

        for (const cls of classes) {
            for (const div of divisions) {
                console.log(`Creating students for ${cls} - ${div}...`);
                for (let i = 1; i <= STUDENTS_PER_DIV; i++) {
                    const studentId = `STU_${cls}_${div}_${i.toString().padStart(3, '0')}`;
                    students.push({
                        name: `Student ${cls} ${div} ${i}`,
                        studentId: studentId,
                        class: cls,
                        division: div,
                        gender: i % 2 === 0 ? 'Female' : 'Male',
                        qrCode: `QR_${studentId}`, // Dummy QR content
                    });
                }
            }
        }

        // Use insertMany for bulk creation. 
        // We use ordered: false so if some IDs exist, it continues with others
        try {
            await Student.insertMany(students, { ordered: false });
            console.log(`✅ Successfully seeded ${students.length} students.`);
        } catch (e) {
            if (e.code === 11000) {
                console.log(`⚠️  Some students already exist. Added new ones.`);
                console.log(`✅ Process completed.`);
            } else {
                throw e;
            }
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedStudents();
