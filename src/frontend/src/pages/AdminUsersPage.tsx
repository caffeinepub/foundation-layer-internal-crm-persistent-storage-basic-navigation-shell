import { useEffect, useState } from 'react';
import { UserCog, Info, Loader2, AlertCircle, UserPlus, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useAdminUsers, useEnsureSuperAdmin, useCreateAdminUser, useUpdateAdminUserStatus } from '@/features/adminUsers';
import { useSessionEmail } from '@/auth/useSessionEmail';
import { ROLE_LABELS, ALL_ROLES } from '@/features/roles/types';
import { RoleStatus, UserRole } from '@/backend';

export default function AdminUsersPage() {
  const { sessionEmail } = useSessionEmail();
  const { data: adminUsers, isLoading, error } = useAdminUsers();
  const ensureSuperAdmin = useEnsureSuperAdmin();
  const createAdminUser = useCreateAdminUser();
  const updateAdminUserStatus = useUpdateAdminUserStatus();

  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState<string | null>(null);
  const [updatingEmail, setUpdatingEmail] = useState<string | null>(null);

  // Automatically ensure the current session email exists as SuperAdmin
  useEffect(() => {
    if (sessionEmail && !ensureSuperAdmin.isPending) {
      ensureSuperAdmin.mutate(sessionEmail);
    }
  }, [sessionEmail]);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  // Clear status update success message after 3 seconds
  useEffect(() => {
    if (statusUpdateSuccess) {
      const timer = setTimeout(() => setStatusUpdateSuccess(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [statusUpdateSuccess]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !role) return;

    createAdminUser.mutate(
      { email, role },
      {
        onSuccess: () => {
          setEmail('');
          setRole('');
          setShowSuccess(true);
        },
      }
    );
  };

  const handleStatusToggle = (userEmail: string, currentStatus: RoleStatus) => {
    const newStatus = currentStatus === RoleStatus.active ? RoleStatus.inactive : RoleStatus.active;
    setUpdatingEmail(userEmail);
    
    updateAdminUserStatus.mutate(
      { email: userEmail, status: newStatus },
      {
        onSuccess: () => {
          setStatusUpdateSuccess('Status updated successfully.');
          setUpdatingEmail(null);
        },
        onError: () => {
          setUpdatingEmail(null);
        },
      }
    );
  };

  const getStatusVariant = (status: RoleStatus): 'default' | 'secondary' => {
    return status === RoleStatus.active ? 'default' : 'secondary';
  };

  const getStatusLabel = (status: RoleStatus): string => {
    return status === RoleStatus.active ? 'Active' : 'Inactive';
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <UserCog className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Admin Users</h1>
          <p className="text-sm text-muted-foreground">Manage system users and their roles</p>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <Alert className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
          <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
          <AlertTitle className="text-green-800 dark:text-green-200">Success</AlertTitle>
          <AlertDescription className="text-green-700 dark:text-green-300">
            Admin user created successfully and added to the list.
          </AlertDescription>
        </Alert>
      )}

      {/* Status Update Success Message */}
      {statusUpdateSuccess && (
        <Alert className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
          <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
          <AlertTitle className="text-green-800 dark:text-green-200">Success</AlertTitle>
          <AlertDescription className="text-green-700 dark:text-green-300">
            {statusUpdateSuccess}
          </AlertDescription>
        </Alert>
      )}

      {/* Error Message */}
      {createAdminUser.isError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {createAdminUser.error instanceof Error
              ? createAdminUser.error.message
              : 'Failed to create admin user. Please try again.'}
          </AlertDescription>
        </Alert>
      )}

      {/* Status Update Error Message */}
      {updateAdminUserStatus.isError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {updateAdminUserStatus.error instanceof Error
              ? updateAdminUserStatus.error.message
              : 'Failed to update user status. Please try again.'}
          </AlertDescription>
        </Alert>
      )}

      {/* Add User Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Add User
          </CardTitle>
          <CardDescription>Create a new admin user with assigned role</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={createAdminUser.isPending}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={role}
                  onValueChange={(value) => setRole(value as UserRole)}
                  disabled={createAdminUser.isPending}
                  required
                >
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_ROLES.map((roleOption) => (
                      <SelectItem key={roleOption} value={roleOption}>
                        {ROLE_LABELS[roleOption]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={createAdminUser.isPending || !email || !role}>
              {createAdminUser.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add User
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Admin Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>System Users</CardTitle>
          <CardDescription>
            Current list of admin users with their assigned roles and status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Status Notice */}
          <Alert className="mb-4 border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
            <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <AlertTitle className="text-blue-800 dark:text-blue-200">Status Information</AlertTitle>
            <AlertDescription className="text-blue-700 dark:text-blue-300">
              User status is for future use only. Changing status does not affect login or access to any page or API.
            </AlertDescription>
          </Alert>

          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              <span className="ml-2 text-sm text-muted-foreground">Loading admin users...</span>
            </div>
          ) : error ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Failed to load admin users. Please try refreshing the page.
              </AlertDescription>
            </Alert>
          ) : !adminUsers || adminUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <UserCog className="h-12 w-12 text-muted-foreground/50 mb-3" />
              <p className="text-sm text-muted-foreground">No admin users found yet.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminUsers.map((user) => (
                  <TableRow key={user.email}>
                    <TableCell className="font-medium">{user.email}</TableCell>
                    <TableCell>{ROLE_LABELS[user.role]}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(user.status)}>
                        {getStatusLabel(user.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {updatingEmail === user.email && (
                          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        )}
                        <div className="flex items-center gap-2">
                          <Label htmlFor={`status-${user.email}`} className="text-sm text-muted-foreground cursor-pointer">
                            {user.status === RoleStatus.active ? 'Active' : 'Inactive'}
                          </Label>
                          <Switch
                            id={`status-${user.email}`}
                            checked={user.status === RoleStatus.active}
                            onCheckedChange={() => handleStatusToggle(user.email, user.status)}
                            disabled={updatingEmail === user.email}
                          />
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
