import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useEntries, useCreateEntry, useUpdateEntry, useDeleteEntry } from './useEntries';

export default function EntriesPanel() {
  const { data: entries, isLoading, error } = useEntries();
  const createEntry = useCreateEntry();
  const updateEntry = useUpdateEntry();
  const deleteEntry = useDeleteEntry();

  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleCreate = async () => {
    if (!newKey.trim() || !newValue.trim()) return;
    await createEntry.mutateAsync({ key: newKey.trim(), value: newValue.trim() });
    setNewKey('');
    setNewValue('');
  };

  const handleStartEdit = (key: string, value: string) => {
    setEditingKey(key);
    setEditValue(value);
  };

  const handleSaveEdit = async (key: string) => {
    if (!editValue.trim()) return;
    await updateEntry.mutateAsync({ key, value: editValue.trim() });
    setEditingKey(null);
    setEditValue('');
  };

  const handleCancelEdit = () => {
    setEditingKey(null);
    setEditValue('');
  };

  const handleDelete = async (key: string) => {
    if (confirm(`Delete entry "${key}"?`)) {
      await deleteEntry.mutateAsync(key);
    }
  };

  return (
    <div className="space-y-6">
      {/* Info Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Persistent Storage Demo</AlertTitle>
        <AlertDescription>
          This demonstrates the backend's persistent storage capability. All entries are saved to the Internet Computer
          and will survive page reloads and canister upgrades.
        </AlertDescription>
      </Alert>

      {/* Create New Entry */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Entry</CardTitle>
          <CardDescription>Create a new key-value entry in persistent storage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-key">Key</Label>
              <Input
                id="new-key"
                placeholder="e.g., setting-name"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                disabled={createEntry.isPending}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-value">Value</Label>
              <Input
                id="new-value"
                placeholder="e.g., setting-value"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                disabled={createEntry.isPending}
              />
            </div>
          </div>
          <Button
            onClick={handleCreate}
            disabled={!newKey.trim() || !newValue.trim() || createEntry.isPending}
            className="mt-4"
          >
            {createEntry.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add Entry
              </>
            )}
          </Button>
          {createEntry.isError && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{(createEntry.error as Error).message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Entries List */}
      <Card>
        <CardHeader>
          <CardTitle>Stored Entries</CardTitle>
          <CardDescription>All entries persisted in the backend</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error Loading Entries</AlertTitle>
              <AlertDescription>{(error as Error).message}</AlertDescription>
            </Alert>
          )}

          {!isLoading && !error && entries && entries.length === 0 && (
            <div className="py-8 text-center text-muted-foreground">
              <p>No entries yet. Add your first entry above.</p>
            </div>
          )}

          {!isLoading && !error && entries && entries.length > 0 && (
            <div className="space-y-3">
              {entries.map((entry) => (
                <div
                  key={entry.key}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex-1 space-y-1">
                    <div className="font-medium text-sm text-foreground">{entry.key}</div>
                    {editingKey === entry.key ? (
                      <Input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="mt-2"
                        autoFocus
                      />
                    ) : (
                      <div className="text-sm text-muted-foreground">{entry.value}</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {editingKey === entry.key ? (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleSaveEdit(entry.key)}
                          disabled={updateEntry.isPending || !editValue.trim()}
                        >
                          {updateEntry.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            'Save'
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleCancelEdit}
                          disabled={updateEntry.isPending}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStartEdit(entry.key, entry.value)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(entry.key)}
                          disabled={deleteEntry.isPending}
                        >
                          {deleteEntry.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
