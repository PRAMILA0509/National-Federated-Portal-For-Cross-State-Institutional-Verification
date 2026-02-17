
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  homeState?: string;
}

export interface Institution {
  id: string;
  name: string;
  state: string;
  uniId: string;
  username: string;
  password?: string;
}

export interface ScholarshipApplication {
  id: string;
  studentId: string;
  studentName: string;
  homeState: string;
  institutionId: string;
  institutionName: string;
  courseDetails: string;
  status: 'Submitted' | 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
