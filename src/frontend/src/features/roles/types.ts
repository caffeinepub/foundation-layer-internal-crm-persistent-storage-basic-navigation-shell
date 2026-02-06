import { UserRole } from '@/backend';

// Map backend enum values to user-facing English labels
export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.superAdmin]: 'Super Admin',
  [UserRole.programManager]: 'Program Manager',
  [UserRole.callingExecutive]: 'Calling Executive',
  [UserRole.medicalTeam]: 'Medical Team',
  [UserRole.consultingExpert]: 'Consulting Expert',
};

// All allowed roles for UI selection
export const ALL_ROLES = [
  UserRole.superAdmin,
  UserRole.programManager,
  UserRole.callingExecutive,
  UserRole.medicalTeam,
  UserRole.consultingExpert,
] as const;
