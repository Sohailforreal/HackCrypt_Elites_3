const mongoose = require('mongoose');
const Session = require('./models/Session');
const Student = require('./models/Student');
const Attendance = require('./models/Attendance');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_system';

const debugAbsentLogic = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to DB');

        // 1. Get the latest session (stopped or active)
        const session = await Session.findOne().sort({ createdAt: -1 });
        if (!session) {
            console.log('No sessions found.');
            process.exit(0);
        }
        console.log(`Latest Session: ${session.name}, Active: ${session.isActive}`);
        console.log(`Session Class: '${session.class}', Division: '${session.division}'`);

        if (!session.class || !session.division) {
            console.log('❌ Session missing Class or Division data!');
        }

        // 2. Find students matching criteria
        const allStudents = await Student.find({
            class: session.class,
            division: session.division
        });
        console.log(`Found ${allStudents.length} students in ${session.class}-${session.division}`);

        // 3. Find present records
        const presentRecords = await Attendance.find({
            sessionId: session._id
        });
        console.log(`Found ${presentRecords.length} attendance records for this session.`);

        // 4. Calculate Absent
        const presentStudentIds = new Set(presentRecords.map(r => r.studentId.toString()));
        const absentStudents = allStudents.filter(student =>
            !presentStudentIds.has(student._id.toString())
        );

        console.log(`Calculated Absent Students: ${absentStudents.length}`);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

debugAbsentLogic();
