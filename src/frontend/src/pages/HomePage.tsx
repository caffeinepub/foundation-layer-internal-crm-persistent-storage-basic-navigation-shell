import { CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function HomePage() {
  const includedFeatures = [
    'Basic navigation shell with header and sidebar',
    'Persistent database storage (survives page reloads)',
    'CRUD operations demo in Settings page',
    'Clean, extensible application structure',
    'Google-based authentication with Internet Identity',
    'Session management with email tracking',
  ];

  const outOfScopeFeatures = [
    'User roles and permissions',
    'Dashboard and analytics',
    'Automation and workflows',
    'Lead-specific business logic',
  ];

  return (
    <div className="container max-w-5xl py-12">
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <Badge variant="default" className="mb-2">
            Foundation Layer
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight">CRM Foundation Ready</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            The base application structure is complete and ready for incremental extension. This foundation provides
            essential infrastructure including authentication without business logic complexity.
          </p>
        </div>

        <Separator />

        {/* Status Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Included Features */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <CardTitle>Included Features</CardTitle>
              </div>
              <CardDescription>What's built into this foundation layer</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {includedFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Out of Scope */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-muted-foreground" />
                <CardTitle>Explicitly Out of Scope</CardTitle>
              </div>
              <CardDescription>Features intentionally excluded for now</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {outOfScopeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>How to extend this foundation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-foreground">
              This foundation is designed to be extended step by step. You can safely add:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Lead management features and workflows</li>
              <li>• Call logging and tracking capabilities</li>
              <li>• Dashboard and analytics views</li>
              <li>• User roles and permissions</li>
              <li>• Automation rules and integrations</li>
            </ul>
            <p className="text-sm text-foreground pt-2">
              Visit the <strong>Settings</strong> page to see the persistent storage demo in action.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
