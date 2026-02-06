import { Settings } from 'lucide-react';
import EntriesPanel from '@/features/entries/EntriesPanel';
import RoleAssignmentPanel from '@/features/roles/RoleAssignmentPanel';

export default function SettingsPage() {
  return (
    <div className="container max-w-5xl py-12">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Settings className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground">Manage your account and preferences</p>
          </div>
        </div>

        <RoleAssignmentPanel />
        <EntriesPanel />
      </div>
    </div>
  );
}
