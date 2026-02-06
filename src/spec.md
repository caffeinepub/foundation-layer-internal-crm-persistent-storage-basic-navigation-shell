# Specification

## Summary
**Goal:** Allow toggling Admin Users between Active and Inactive with backend persistence and an immediate Admin Users list refresh, without affecting access or enforcing permissions.

**Planned changes:**
- Extend the Motoko backend admin-users API to update an existing AdminUser’s status (Active/Inactive) by email and persist it in canister state, returning a clear error if the email does not exist.
- Add a React Query mutation hook in `frontend/src/features/adminUsers/useAdminUsers.ts` to call the new backend status-update method, handle the “actor not initialized” case consistently, and invalidate/refetch `['adminUsers']` on success.
- Update `frontend/src/pages/AdminUsersPage.tsx` to include an in-table status toggle per user with clear English loading/success/error feedback and text clarifying status is for future use only (no impact on login/pages/APIs).

**User-visible outcome:** On the Admin Users page, a user can toggle an admin’s status between Active and Inactive; the change is saved and the list updates immediately, with clear on-page feedback and no impact on access anywhere.
