import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialStudents, initialActivityLogs, initialCurriculumModules } from '../data/seedData';

const AppStateContext = createContext();

const STORAGE_KEY = 'appState_eduPulse';

export const AppStateProvider = ({ children }) => {
  // 1. Initialize state from localStorage or seed data
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          students: parsed.students || initialStudents,
          attendanceLogs: parsed.attendanceLogs || [],
          activityLogs: parsed.activityLogs || initialActivityLogs,
          curriculumModules: parsed.curriculumModules || initialCurriculumModules,
          currentModuleId: parsed.currentModuleId || 'MOD-301',
          userRole: parsed.userRole || 'teacher', // 'teacher' or 'student'
        };
      }
    } catch (e) {
      console.error('Failed to parse localStorage appState', e);
    }
    return {
      students: initialStudents,
      attendanceLogs: [],
      activityLogs: initialActivityLogs,
      curriculumModules: initialCurriculumModules,
      currentModuleId: 'MOD-301',
      userRole: 'teacher',
    };
  });

  // UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'present', 'absent', 'late', 'atRisk'
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'attendance', 'curriculum', 'activity'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // 2. Persist state to localStorage on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        students: state.students,
        attendanceLogs: state.attendanceLogs,
        activityLogs: state.activityLogs,
        curriculumModules: state.curriculumModules,
        currentModuleId: state.currentModuleId,
        userRole: state.userRole,
      }));
    } catch (e) {
      console.error('Failed to save appState to localStorage', e);
    }
  }, [state]);

  // Helper to trigger UI toasts
  const showToast = (message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Action: Toggle Student Status Today (Present / Late / Absent)
  const updateStudentAttendance = (studentId, newStatus) => {
    setState((prevState) => {
      const updatedStudents = prevState.students.map((student) => {
        if (student.id !== studentId) return student;

        const oldStatus = student.statusToday;
        if (oldStatus === newStatus) return student;

        let present = student.presentCount;
        let absent = student.absentCount;
        let late = student.lateCount;

        // Revert old status
        if (oldStatus === 'present') present--;
        if (oldStatus === 'absent') absent--;
        if (oldStatus === 'late') late--;

        // Apply new status
        if (newStatus === 'present') present++;
        if (newStatus === 'absent') absent++;
        if (newStatus === 'late') late++;

        const total = student.totalClasses || 30;
        // Calculate weighted percentage (Present = 100%, Late = 50%, Absent = 0%)
        const calculatedRate = Math.min(100, Math.max(0, ((present + late * 0.5) / total) * 100));

        // At-risk algorithm: attendance rate < 85% OR 4+ absent classes
        const atRisk = calculatedRate < 85 || absent >= 4;

        let tags = [...student.tags];
        if (atRisk && !tags.includes('At-Risk')) {
          tags.push('At-Risk');
        } else if (!atRisk && tags.includes('At-Risk')) {
          tags = tags.filter((t) => t !== 'At-Risk');
        }

        return {
          ...student,
          statusToday: newStatus,
          presentCount: Math.max(0, present),
          absentCount: Math.max(0, absent),
          lateCount: Math.max(0, late),
          attendanceRate: Number(calculatedRate.toFixed(1)),
          atRisk,
          tags,
        };
      });

      // Add entry to attendance logs
      const targetStudent = prevState.students.find((s) => s.id === studentId);
      const newLog = {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0],
        studentId,
        studentName: targetStudent ? targetStudent.name : 'Student',
        previousStatus: targetStudent ? targetStudent.statusToday : 'unknown',
        newStatus,
        author: state.userRole === 'teacher' ? 'Dr. Sarah Vance (Teacher)' : 'System Auto-Log',
      };

      showToast(`Updated ${targetStudent?.name} to ${newStatus.toUpperCase()}`, newStatus === 'absent' ? 'warning' : 'success');

      return {
        ...prevState,
        students: updatedStudents,
        attendanceLogs: [newLog, ...prevState.attendanceLogs],
      };
    });
  };

  // Action: Add note to student record
  const addStudentNote = (studentId, text) => {
    if (!text || !text.trim()) return;

    setState((prevState) => {
      const updatedStudents = prevState.students.map((student) => {
        if (student.id !== studentId) return student;
        const newNote = {
          id: `note-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          author: state.userRole === 'teacher' ? 'Dr. Sarah Vance' : 'Student Entry',
          text: text.trim(),
        };
        return {
          ...student,
          notes: [newNote, ...student.notes],
        };
      });

      showToast('Student note saved successfully', 'success');

      return {
        ...prevState,
        students: updatedStudents,
      };
    });
  };

  // Action: Add Activity Log
  const addActivityLog = (logData) => {
    const student = state.students.find((s) => s.id === logData.studentId);
    const activeModule = state.curriculumModules.find((m) => m.id === state.currentModuleId);

    const newActivity = {
      id: `ACT-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
      studentId: logData.studentId,
      studentName: student ? student.name : 'Unknown Student',
      avatar: student ? student.avatar : '',
      moduleCode: activeModule ? activeModule.code : 'CS-301',
      moduleTitle: activeModule ? activeModule.title : 'General',
      activityType: logData.activityType || 'Participation',
      description: logData.description,
      points: logData.points || '+10 XP',
      badgeColor: logData.badgeColor || 'indigo',
    };

    setState((prevState) => ({
      ...prevState,
      activityLogs: [newActivity, ...prevState.activityLogs],
    }));

    showToast(`Logged activity for ${student ? student.name : 'Student'}`, 'success');
  };

  // Action: Switch Active Curriculum Module
  const setCurrentModuleId = (moduleId) => {
    setState((prevState) => ({ ...prevState, currentModuleId: moduleId }));
    const mod = state.curriculumModules.find((m) => m.id === moduleId);
    showToast(`Switched active module to: ${mod ? mod.code : moduleId}`, 'info');
  };

  // Action: Update Module Progress or Lesson Status
  const toggleLessonStatus = (moduleId, lessonId) => {
    setState((prevState) => {
      const updatedModules = prevState.curriculumModules.map((mod) => {
        if (mod.id !== moduleId) return mod;
        const updatedLessons = mod.lessons.map((les) => {
          if (les.id !== lessonId) return les;
          const nextStatus = les.status === 'completed' ? 'upcoming' : 'completed';
          return { ...les, status: nextStatus };
        });

        const completedCount = updatedLessons.filter((l) => l.status === 'completed').length;
        const calculatedProgress = Math.round((completedCount / updatedLessons.length) * 100);

        return {
          ...mod,
          lessons: updatedLessons,
          completedLessons: completedCount,
          progress: calculatedProgress,
        };
      });

      return { ...prevState, curriculumModules: updatedModules };
    });
    showToast('Updated curriculum lesson status', 'success');
  };

  // Action: Toggle User Role (Teacher / Student)
  const setUserRole = (role) => {
    setState((prevState) => ({ ...prevState, userRole: role }));
    showToast(`Switched workspace role to ${role.toUpperCase()}`, 'info');
  };

  // Action: Reset State to Seed Data
  const resetToSeedData = () => {
    setIsLoading(true);
    setTimeout(() => {
      localStorage.removeItem(STORAGE_KEY);
      setState({
        students: initialStudents,
        attendanceLogs: [],
        activityLogs: initialActivityLogs,
        curriculumModules: initialCurriculumModules,
        currentModuleId: 'MOD-301',
        userRole: 'teacher',
      });
      setIsLoading(false);
      showToast('Reset state to initial seed data!', 'warning');
    }, 400);
  };

  // Derived Statistics for Dashboard & Attendance
  const activeModule = state.curriculumModules.find((m) => m.id === state.currentModuleId) || state.curriculumModules[0];

  const totalStudents = state.students.length;
  const presentToday = state.students.filter((s) => s.statusToday === 'present').length;
  const absentToday = state.students.filter((s) => s.statusToday === 'absent').length;
  const lateToday = state.students.filter((s) => s.statusToday === 'late').length;
  const atRiskCount = state.students.filter((s) => s.atRisk).length;
  const overallAttendanceRate = Math.round(
    (state.students.reduce((acc, curr) => acc + curr.attendanceRate, 0) / (totalStudents || 1))
  );

  return (
    <AppStateContext.Provider
      value={{
        students: state.students,
        attendanceLogs: state.attendanceLogs,
        activityLogs: state.activityLogs,
        curriculumModules: state.curriculumModules,
        currentModuleId: state.currentModuleId,
        activeModule,
        userRole: state.userRole,
        
        // UI states
        searchQuery,
        setSearchQuery,
        filterStatus,
        setFilterStatus,
        selectedStudentId,
        setSelectedStudentId,
        activeTab,
        setActiveTab,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        toast,
        isLoading,

        // Derived Stats
        stats: {
          totalStudents,
          presentToday,
          absentToday,
          lateToday,
          atRiskCount,
          overallAttendanceRate,
        },

        // Actions
        updateStudentAttendance,
        addStudentNote,
        addActivityLog,
        setCurrentModuleId,
        toggleLessonStatus,
        setUserRole,
        resetToSeedData,
        showToast,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
