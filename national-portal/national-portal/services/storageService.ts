
import { Institution, User, ScholarshipApplication } from '../types';

const KEYS = {
  INSTITUTIONS: 'e_gov_institutions',
  STUDENTS: 'e_gov_students',
  APPLICATIONS: 'e_gov_applications',
  SESSION: 'e_gov_session'
};

export const storageService = {
  // Institutions
  getInstitutions: (): Institution[] => {
    const data = localStorage.getItem(KEYS.INSTITUTIONS);
    return data ? JSON.parse(data) : [];
  },
  saveInstitution: (institution: Institution): void => {
    const list = storageService.getInstitutions();
    list.push(institution);
    localStorage.setItem(KEYS.INSTITUTIONS, JSON.stringify(list));
  },

  // Students
  getStudents: (): User[] => {
    const data = localStorage.getItem(KEYS.STUDENTS);
    return data ? JSON.parse(data) : [];
  },
  saveStudent: (student: User, password?: string): void => {
    const list = storageService.getStudents();
    // In a real app we'd hash passwords, but for Phase 1 we store them simply
    const studentWithPass = { ...student, password }; 
    list.push(studentWithPass as any);
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(list));
  },

  // Applications
  getApplications: (): ScholarshipApplication[] => {
    const data = localStorage.getItem(KEYS.APPLICATIONS);
    return data ? JSON.parse(data) : [];
  },
  saveApplication: (application: ScholarshipApplication): void => {
    const list = storageService.getApplications();
    list.push(application);
    localStorage.setItem(KEYS.APPLICATIONS, JSON.stringify(list));
  },
  getApplicationsByStudent: (studentId: string): ScholarshipApplication[] => {
    return storageService.getApplications().filter(app => app.studentId === studentId);
  },

  // Session / Auth
  setSession: (user: User | null): void => {
    if (user) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  },
  getSession: (): User | null => {
    const data = localStorage.getItem(KEYS.SESSION);
    return data ? JSON.parse(data) : null;
  }
};
