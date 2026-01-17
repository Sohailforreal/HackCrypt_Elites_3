const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

// Create/Start a new session
router.post('/start', async (req, res) => {
    try {
        const { name, durationMinutes, class: className, division, subject } = req.body;

        // Check if there is already an active session
        const activeSession = await Session.findOne({
            isActive: true,
            endTime: { $gt: new Date() }
        });

        if (activeSession) {
            return res.status(409).json({
                success: false,
                message: 'An attendance session is already active.',
                session: activeSession
            });
        }

        const startTime = new Date();
        const endTime = new Date(startTime.getTime() + (durationMinutes || 60) * 60000);

        const newSession = new Session({
            name: name || `Session - ${startTime.toLocaleDateString()} ${startTime.toLocaleTimeString()}`,
            class: className,
            division,
            subject,
            startTime,
            endTime,
            isActive: true
        });

        await newSession.save();

        res.status(201).json({
            success: true,
            message: 'Attendance session started successfully',
            session: newSession
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to start session',
            error: error.message
        });
    }
});

// Stop a session
router.post('/stop/:id', async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);
        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }

        // 1. Mark session as inactive
        session.isActive = false;
        session.endTime = new Date(); // End strictly at this moment
        await session.save();

        // 2. Automatic Absent Marking Logic
        // Only run this if the session has a specific Class and Division defined
        console.log(`[STOP SESSION] ID: ${session._id}, Class: ${session.class}, Division: ${session.division}`);

        if (session.class && session.division) {
            // Find all students in this class and division
            const allStudents = await Student.find({
                class: session.class,
                division: session.division
            });
            console.log(`[STOP SESSION] Found ${allStudents.length} students in ${session.class}-${session.division}`);

            // Find all attendance records for this specific session
            const presentRecords = await Attendance.find({
                sessionId: session._id
            });
            console.log(`[STOP SESSION] Found ${presentRecords.length} present records`);

            // Create a Set of student IDs who were PRESENT
            const presentStudentIds = new Set(presentRecords.map(r => r.studentId.toString()));

            // Identify students who are NOT in the present list
            const absentStudents = allStudents.filter(student =>
                !presentStudentIds.has(student._id.toString())
            );
            console.log(`[STOP SESSION] Calculated ${absentStudents.length} absent students`);

            // Create Absent records for them
            if (absentStudents.length > 0) {
                const absentRecords = absentStudents.map(student => ({
                    studentId: student._id,
                    sessionId: session._id,
                    date: new Date(),
                    status: 'Absent',
                    qrVerified: false,
                    fingerprintVerified: false,
                    photoVerified: false
                }));

                await Attendance.insertMany(absentRecords);
                console.log(`Automatically marked ${absentRecords.length} students as Absent.`);
            }
        } else {
            console.log('[STOP SESSION] Session missing Class/Division, skipping absent marking.');
        }

        res.json({
            success: true,
            message: 'Session stopped successfully',
            session
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to stop session',
            error: error.message
        });
    }
});

// Get currently active session
router.get('/active', async (req, res) => {
    try {
        const activeSession = await Session.findOne({
            isActive: true,
            endTime: { $gt: new Date() }
        });

        if (!activeSession) {
            return res.status(200).json({
                success: false,
                message: 'No active session'
            });
        }

        res.status(200).json({
            success: true,
            session: activeSession
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch session',
            error: error.message
        });
    }
});

module.exports = router;
