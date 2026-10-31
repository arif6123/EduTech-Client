import type { IModule } from "./coursePlayer.types";

export const MOCK_COURSE_MODULES: IModule[] = [
  {
    id: "mod-56",
    moduleNumber: 56,
    title: "Project Foundation & Database Setup",
    totalDuration: "1 h 13 m",
    completedCount: 11,
    totalCount: 11,
    lessons: [
      { id: "les-56-1", title: "56-1 Project Architecture & Setup", duration: "08:12", isCompleted: true },
      { id: "les-56-2", title: "56-2 PostgreSQL & Database Connection", duration: "12:45", isCompleted: true },
      { id: "les-56-3", title: "56-3 Schema Modeling & Migration", duration: "14:20", isCompleted: true },
    ],
  },
  {
    id: "mod-57",
    moduleNumber: 57,
    title: "Patient Management & Authentication Setup",
    totalDuration: "1 h 47 m",
    completedCount: 11,
    totalCount: 11,
    lessons: [
      { id: "les-57-1", title: "57-1 JWT Authentication Flow", duration: "15:20", isCompleted: true },
      { id: "les-57-2", title: "57-2 Role-Based Access Control", duration: "18:10", isCompleted: true },
    ],
  },
  {
    id: "mod-58",
    moduleNumber: 58,
    title: "User Retrieval, Query Optimization & Authentication Middleware",
    totalDuration: "1 h 35 m",
    completedCount: 11,
    totalCount: 11,
    lessons: [
      { id: "les-58-1", title: "58-1 Query Filtering & Pagination", duration: "16:40", isCompleted: true },
      { id: "les-58-2", title: "58-2 Auth Guard Implementation", duration: "11:35", isCompleted: true },
    ],
  },
  {
    id: "mod-59",
    moduleNumber: 59,
    title: "Doctor Schedule Management",
    totalDuration: "1 h 51 m",
    completedCount: 11,
    totalCount: 11,
    lessons: [
      { id: "les-59-1", title: "59-1 Slot Creation & Availability", duration: "19:15", isCompleted: true },
      { id: "les-59-2", title: "59-2 Conflict Resolution", duration: "14:05", isCompleted: true },
    ],
  },
  {
    id: "mod-60",
    moduleNumber: 60,
    title: "Error Handling, Validation & Doctor Specialty Management",
    totalDuration: "1 h 37 m",
    completedCount: 11,
    totalCount: 11,
    lessons: [
      { id: "les-60-1", title: "60-1 Global Error Handler", duration: "13:40", isCompleted: true },
      { id: "les-60-2", title: "60-2 Zod Schema Validations", duration: "17:22", isCompleted: true },
    ],
  },
  {
    id: "mod-75",
    moduleNumber: 75,
    title: "PH Healthcare Frontend Part-1",
    totalDuration: "1 h 30 m",
    completedCount: 14,
    totalCount: 15,
    lessons: [
      { id: "les-75-1", title: "75-1 Project Setup & Theme Configuration", duration: "10:15", isCompleted: true },
      { id: "les-75-2", title: "75-2 Dashboard Layout Construction", duration: "14:30", isCompleted: true },
      { id: "les-75-13", title: "75-13 Form Integration & State Handling", duration: "12:50", isCompleted: true },
      { id: "les-75-14", title: "75-14 Module Wrap Up", duration: "13:16", isCompleted: false },
    ],
  },
];

