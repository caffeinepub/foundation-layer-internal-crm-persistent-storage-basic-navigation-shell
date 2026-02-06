import { useEffect, useState } from 'react';
import { useLeads } from '@/features/leads/useLeads';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, BarChart3, CheckCircle2 } from 'lucide-react';
import { CallStatus, AttendanceStatus, PaymentStatus } from '@/backend';

export default function DashboardPage() {
  const { data: leads, isLoading, isError, error, dataUpdatedAt } = useLeads();
  const [lastUpdateTime, setLastUpdateTime] = useState<number | null>(null);
  const [showUpdateConfirmation, setShowUpdateConfirmation] = useState(false);

  // Track when data updates to show confirmation
  useEffect(() => {
    if (dataUpdatedAt && lastUpdateTime && dataUpdatedAt > lastUpdateTime) {
      setShowUpdateConfirmation(true);
      const timer = setTimeout(() => setShowUpdateConfirmation(false), 3000);
      return () => clearTimeout(timer);
    }
    if (dataUpdatedAt) {
      setLastUpdateTime(dataUpdatedAt);
    }
  }, [dataUpdatedAt, lastUpdateTime]);

  // Calculate metrics
  const totalLeads = leads?.length || 0;
  const callsConnected = leads?.filter((lead) => lead.firstCallStatus === CallStatus.connected).length || 0;
  const webinarAttended = leads?.filter((lead) => lead.webinarTracking.attendance === AttendanceStatus.attended).length || 0;
  const consultancyBooked = leads?.filter((lead) => lead.consultancyBooking.slotBooked === true).length || 0;
  const paymentsCompleted = leads?.filter((lead) => lead.consultancyBooking.paymentStatus === PaymentStatus.paid).length || 0;

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertDescription>
            Failed to load dashboard data: {error instanceof Error ? error.message : 'Unknown error'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of lead conversion metrics</p>
      </div>

      {/* Success confirmation after initial load */}
      {!isLoading && !isError && (
        <Alert className="border-primary/50 bg-primary/5">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <AlertDescription className="text-foreground">
            Dashboard loaded successfully. All counts are up to date.
          </AlertDescription>
        </Alert>
      )}

      {/* Update confirmation when data refreshes */}
      {showUpdateConfirmation && (
        <Alert className="border-primary/50 bg-primary/5">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <AlertDescription className="text-foreground">
            Dashboard counts have been updated with the latest data.
          </AlertDescription>
        </Alert>
      )}

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {/* Total Leads */}
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Total Leads
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{totalLeads}</div>
          </CardContent>
        </Card>

        {/* Calls Connected */}
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Calls Connected
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{callsConnected}</div>
            <p className="text-xs text-muted-foreground mt-1">First Call Status = Connected</p>
          </CardContent>
        </Card>

        {/* Webinar Attended */}
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Webinar Attended
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{webinarAttended}</div>
            <p className="text-xs text-muted-foreground mt-1">Attendance = Attended</p>
          </CardContent>
        </Card>

        {/* Consultancy Booked */}
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Consultancy Booked
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{consultancyBooked}</div>
            <p className="text-xs text-muted-foreground mt-1">Slot Booked = Yes</p>
          </CardContent>
        </Card>

        {/* Payments Completed */}
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Payments Completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{paymentsCompleted}</div>
            <p className="text-xs text-muted-foreground mt-1">Payment Status = Paid</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
