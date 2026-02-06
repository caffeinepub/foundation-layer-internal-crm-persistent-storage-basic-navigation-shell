import { Phone, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function CallsPlaceholderPage() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Phone className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Calls</h1>
            <p className="text-muted-foreground">Call management placeholder</p>
          </div>
        </div>

        <Alert>
          <ArrowRight className="h-4 w-4" />
          <AlertTitle>Placeholder Page</AlertTitle>
          <AlertDescription>
            This page is intentionally left as a placeholder. Call logging and tracking features will be added in
            future iterations.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Future Call Features</CardTitle>
            <CardDescription>Planned functionality for this section</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Call logging and history</li>
              <li>• Call duration and outcome tracking</li>
              <li>• Notes and follow-up reminders</li>
              <li>• Call scheduling and calendar integration</li>
              <li>• Recording and transcription links</li>
              <li>• Call analytics and reporting</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
