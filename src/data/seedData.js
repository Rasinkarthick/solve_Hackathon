export const initialStudents = [
  {
    id: "STU-101",
    name: "Alex Morgan",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 29,
    absentCount: 0,
    lateCount: 1,
    attendanceRate: 96.7,
    statusToday: "present",
    atRisk: false,
    tags: ["Honor Roll", "Lead Presenter"],
    notes: [
      { id: "n1", date: "2026-08-07", author: "Dr. Sarah Vance", text: "Great presentation in class on React Hooks architecture!" },
      { id: "n2", date: "2026-08-01", author: "System", text: "Perfect attendance record maintained for 3 consecutive weeks." }
    ]
  },
  {
    id: "STU-102",
    name: "Marcus Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 22,
    absentCount: 6,
    lateCount: 2,
    attendanceRate: 73.3,
    statusToday: "absent",
    atRisk: true,
    tags: ["At-Risk", "Needs Review"],
    notes: [
      { id: "n3", date: "2026-08-06", author: "Dr. Sarah Vance", text: "Missed 2 consecutive lab sessions without prior notice. Follow-up email sent." },
      { id: "n4", date: "2026-07-28", author: "Academic Advisor", text: "Struggling with Recursion & Tree Data Structures." }
    ]
  },
  {
    id: "STU-103",
    name: "Sophia Rodriguez",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 28,
    absentCount: 1,
    lateCount: 1,
    attendanceRate: 93.3,
    statusToday: "present",
    atRisk: false,
    tags: ["Top Contributor", "Peer Tutor"],
    notes: [
      { id: "n5", date: "2026-08-08", author: "Dr. Sarah Vance", text: "Assisted fellow students with state management bugs during morning workshop." }
    ]
  },
  {
    id: "STU-104",
    name: "Liam O'Connor",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 25,
    absentCount: 3,
    lateCount: 2,
    attendanceRate: 83.3,
    statusToday: "late",
    atRisk: true,
    tags: ["Warning", "Late Arrivals"],
    notes: [
      { id: "n6", date: "2026-08-08", author: "Dr. Sarah Vance", text: "Arrived 15 minutes late due to transit delay. Completed quiz on time." },
      { id: "n7", date: "2026-08-02", author: "System", text: "Attendance dropped below 85% threshold." }
    ]
  },
  {
    id: "STU-105",
    name: "Emily Watson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 30,
    absentCount: 0,
    lateCount: 0,
    attendanceRate: 100.0,
    statusToday: "present",
    atRisk: false,
    tags: ["100% Attendance", "Quiz Champion"],
    notes: [
      { id: "n8", date: "2026-08-05", author: "Dr. Sarah Vance", text: "Perfect score (100%) on Module 3 State Management Assessment!" }
    ]
  },
  {
    id: "STU-106",
    name: "Devon Tremblay",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 24,
    absentCount: 4,
    lateCount: 2,
    attendanceRate: 80.0,
    statusToday: "absent",
    atRisk: true,
    tags: ["At-Risk", "Parent Contacted"],
    notes: [
      { id: "n9", date: "2026-08-08", author: "System", text: "Marked absent today. Automatically sent notification to guardian." }
    ]
  },
  {
    id: "STU-107",
    name: "Aisha Patel",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 27,
    absentCount: 2,
    lateCount: 1,
    attendanceRate: 90.0,
    statusToday: "present",
    atRisk: false,
    tags: ["Active Builder"],
    notes: [
      { id: "n10", date: "2026-08-04", author: "Dr. Sarah Vance", text: "Submitted extra credit module for Tailwind CSS animation techniques." }
    ]
  },
  {
    id: "STU-108",
    name: "Jordan Taylor",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 11 - Computer Science",
    totalClasses: 30,
    presentCount: 26,
    absentCount: 2,
    lateCount: 2,
    attendanceRate: 86.7,
    statusToday: "present",
    atRisk: false,
    tags: ["Consistent Progress"],
    notes: [
      { id: "n11", date: "2026-08-03", author: "Dr. Sarah Vance", text: "Active participation in debugging sprint sessions." }
    ]
  }
];

export const initialActivityLogs = [
  {
    id: "ACT-501",
    timestamp: "10:14 AM",
    date: "2026-08-08",
    studentId: "STU-101",
    studentName: "Alex Morgan",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Presentation",
    description: "Demonstrated custom context hook with localStorage fallback to class.",
    points: "+15 XP",
    badgeColor: "indigo"
  },
  {
    id: "ACT-502",
    timestamp: "09:45 AM",
    date: "2026-08-08",
    studentId: "STU-103",
    studentName: "Sophia Rodriguez",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Peer Review",
    description: "Reviewed pull requests for Member 2 Attendance component.",
    points: "+10 XP",
    badgeColor: "emerald"
  },
  {
    id: "ACT-503",
    timestamp: "09:30 AM",
    date: "2026-08-08",
    studentId: "STU-105",
    studentName: "Emily Watson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Quiz Complete",
    description: "Scored 100% on React State Flow & Props Validation Sprint Quiz.",
    points: "+20 XP",
    badgeColor: "cyan"
  },
  {
    id: "ACT-504",
    timestamp: "09:15 AM",
    date: "2026-08-08",
    studentId: "STU-104",
    studentName: "Liam O'Connor",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Lab Submission",
    description: "Submitted late arrival entry and completed responsive CSS exercise.",
    points: "+5 XP",
    badgeColor: "amber"
  },
  {
    id: "ACT-505",
    timestamp: "08:55 AM",
    date: "2026-08-08",
    studentId: "STU-107",
    studentName: "Aisha Patel",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Code Challenge",
    description: "Implemented glassmorphism card animation & smooth hover states.",
    points: "+12 XP",
    badgeColor: "purple"
  },
  {
    id: "ACT-506",
    timestamp: "08:30 AM",
    date: "2026-08-08",
    studentId: "STU-108",
    studentName: "Jordan Taylor",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    moduleCode: "MOD-301",
    moduleTitle: "State Integration & React Context",
    activityType: "Discussion",
    description: "Posed key architecture question regarding localStorage sync during offline mode.",
    points: "+8 XP",
    badgeColor: "indigo"
  }
];

export const initialCurriculumModules = [
  {
    id: "MOD-301",
    code: "CS-301",
    title: "State Integration & React Context",
    instructor: "Dr. Sarah Vance",
    description: "Centralized state architecture, custom hooks, reducer patterns, and localStorage persistence for high-concurrency web apps.",
    status: "Active",
    progress: 78,
    totalLessons: 12,
    completedLessons: 9,
    currentTopic: "Lesson 10: LocalStorage Syncing & High-Performance Renders",
    schedule: "Mon/Wed/Fri - 09:00 AM",
    tags: ["React", "State Management", "Hooks"],
    lessons: [
      { id: "l1", title: "React Context Architecture & Patterns", status: "completed", duration: "45 mins" },
      { id: "l2", title: "Designing Centralized App State", status: "completed", duration: "60 mins" },
      { id: "l3", title: "LocalStorage Persistence & Hydration", status: "completed", duration: "50 mins" },
      { id: "l4", title: "Optimizing Component Re-renders", status: "completed", duration: "55 mins" },
      { id: "l5", title: "Handling Asynchronous State & Real-time Feeds", status: "active", duration: "45 mins" },
      { id: "l6", title: "End-to-End Sprint Integration & Demo Prep", status: "upcoming", duration: "60 mins" }
    ]
  },
  {
    id: "MOD-302",
    code: "CS-302",
    title: "UI/UX Micro-Interactions & Transitions",
    instructor: "Prof. Elena Rostova",
    description: "Designing modern web application interfaces with tailwind CSS, cubic-bezier transitions, glassmorphism, and responsive breakpoints.",
    status: "Upcoming",
    progress: 45,
    totalLessons: 10,
    completedLessons: 4,
    currentTopic: "Lesson 5: Mobile First Responsive Layouts & Touch Controls",
    schedule: "Tue/Thu - 11:00 AM",
    tags: ["CSS", "Design Systems", "Animation"],
    lessons: [
      { id: "l21", title: "Visual Hierarchy & Typography Tokens", status: "completed", duration: "40 mins" },
      { id: "l22", title: "Glassmorphism & Backdrop Filters", status: "completed", duration: "50 mins" },
      { id: "l23", title: "Smooth Cubic-Bezier Animations", status: "completed", duration: "45 mins" },
      { id: "l24", title: "Mobile 375px Drawer Navigation", status: "active", duration: "55 mins" }
    ]
  },
  {
    id: "MOD-303",
    code: "CS-303",
    title: "Full-Stack Data Engineering & API Sync",
    instructor: "Dr. Alan Turing Jr.",
    description: "Building scalable backend connections, WebSocket live updates, REST endpoints, and schema validation.",
    status: "Planned",
    progress: 20,
    totalLessons: 14,
    completedLessons: 3,
    currentTopic: "Lesson 4: WebSocket Connections & Live Feed Streaming",
    schedule: "Wed/Fri - 02:00 PM",
    tags: ["Node.js", "WebSockets", "Databases"],
    lessons: [
      { id: "l31", title: "RESTful Architecture Principles", status: "completed", duration: "60 mins" },
      { id: "l32", title: "Real-time Data Streaming", status: "active", duration: "50 mins" }
    ]
  }
];
