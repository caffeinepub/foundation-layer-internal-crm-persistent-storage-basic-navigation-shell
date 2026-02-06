import { Users, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LeadsPlaceholderPage() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
            <p className="text-muted-foreground">Lead management placeholder</p>
          </div>
        </div>

        <Alert>
          <ArrowRight className="h-4 w-4" />
          <AlertTitle>Placeholder Page</AlertTitle>
          <AlertDescription>
            This page is intentionally left as a placeholder. Lead management features and business logic will be added
            in future iterations.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Future Lead Features</CardTitle>
            <CardDescription>Planned functionality for this section</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Lead creation and editing</li>
              <li>• Lead status tracking and pipeline stages</li>
              <li>• Contact information management</li>
              <li>• Lead assignment and ownership</li>
              <li>• Activity history and notes</li>
              <li>• Lead scoring and qualification</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
