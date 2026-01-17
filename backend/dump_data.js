const mongoose = require('mongoose');
const Session = require('./models/Session');
const Student = require('./models/Student');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_system';

const dumpData = async () => {
    try {
        await mongoose.connect(MONGO_URI);

        console.log('--- RECENT SESSIONS ---');
        const sessions = await Session.find().sort({ createdAt: -1 }).limit(3);
        sessions.forEach(s => {
            console.log(`ID: ${s._id}, Class: '${s.class}', Div: '${s.division}', Active: ${s.isActive}`);
        });

        console.log('\n--- STUDENT COUNT CHECK ---');
        const se_a = await Student.countDocuments({ class: 'SE', division: 'A' });
        console.log(`SE - A: ${se_a}`);
        const se_b = await Student.countDocuments({ class: 'SE', division: 'B' });
        console.log(`SE - B: ${se_b}`);

        console.log('\n--- SAMPLE STUDENT ---');
        const student = await Student.findOne({ class: 'SE', division: 'A' });
        if (student) console.log(JSON.stringify(student, null, 2));

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

dumpData();
