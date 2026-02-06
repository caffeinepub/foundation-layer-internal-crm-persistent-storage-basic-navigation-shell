import { useState } from 'react';
import { useSessionEmail } from '@/auth/useSessionEmail';
import { useUserRole, useSetUserRole } from './useUserRole';
import { ROLE_LABELS, ALL_ROLES } from './types';
import { UserRole } from '@/backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function RoleAssignmentPanel() {
  const { sessionEmail } = useSessionEmail();
  const { data: currentRole, isLoading: isLoadingRole, error: roleError } = useUserRole(sessionEmail);
  const setRoleMutation = useSetUserRole();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = async () => {
    if (!sessionEmail || !selectedRole) return;
    
    setShowSuccess(false);
    try {
      await setRoleMutation.mutateAsync({ email: sessionEmail, role: selectedRole });
      setShowSuccess(true);
      setSelectedRole(null);
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      // Error is handled by mutation state
    }
  };

  const displayRole = currentRole || 'Not set yet';
  const displayRoleLabel = currentRole ? ROLE_LABELS[currentRole] : 'Not set yet';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>User Role Assignment</CardTitle>
            <CardDescription>Assign a role to your account (SAFE MODE - display only)</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Role Display */}
        <div className="space-y-2">
          <Label>Current Role</Label>
          {isLoadingRole ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading role...
            </div>
          ) : roleError ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Failed to load role</AlertDescription>
            </Alert>
          ) : (
            <div className="rounded-md border border-border bg-muted/50 px-3 py-2 text-sm">
              {displayRoleLabel}
            </div>
          )}
        </div>

        {/* Role Selector */}
        <div className="space-y-2">
          <Label htmlFor="role-select">Select New Role</Label>
          <Select
            value={selectedRole || ''}
            onValueChange={(value) => setSelectedRole(value as UserRole)}
          >
            <SelectTrigger id="role-select">
              <SelectValue placeholder="Choose a role..." />
            </SelectTrigger>
            <SelectContent>
              {ALL_ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {ROLE_LABELS[role]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={!selectedRole || setRoleMutation.isPending}
          className="w-full"
        >
          {setRoleMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Role'
          )}
        </Button>

        {/* Success Message */}
        {showSuccess && (
          <Alert className="border-green-200 bg-green-50 text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-100">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>Role saved successfully.</AlertDescription>
          </Alert>
        )}

        {/* Error Message */}
        {setRoleMutation.isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to save role. Please try again.
            </AlertDescription>
          </Alert>
        )}

        {/* SAFE MODE Notice */}
        <Alert>
          <AlertDescription className="text-xs">
            <strong>SAFE MODE:</strong> Roles are stored but not enforced. All pages and features remain accessible regardless of role.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
