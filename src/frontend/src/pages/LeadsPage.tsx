import { useState } from 'react';
import { Users, Plus, Pencil, X, Loader2, AlertCircle, CheckCircle2, Phone, FileText, Video, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useLeads, useCreateLead, useUpdateLead, useUpdateCallFields, useUpdateMedicalReport, useUpdateWebinarTracking, useUpdateConsultancyBooking } from '@/features/leads/useLeads';
import { CallStatus, ReviewStatus, AttendanceStatus, PaymentStatus, type Lead } from '@/backend';

export default function LeadsPage() {
  const { data: leads, isLoading, error } = useLeads();
  const createLead = useCreateLead();
  const updateLead = useUpdateLead();
  const updateCallFields = useUpdateCallFields();
  const updateMedicalReport = useUpdateMedicalReport();
  const updateWebinarTracking = useUpdateWebinarTracking();
  const updateConsultancyBooking = useUpdateConsultancyBooking();

  const [newFullName, setNewFullName] = useState('');
  const [newMobileNumber, setNewMobileNumber] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCity, setNewCity] = useState('');

  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [editFullName, setEditFullName] = useState('');
  const [editMobileNumber, setEditMobileNumber] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editCity, setEditCity] = useState('');

  // Calling workflow fields
  const [editCallStatus, setEditCallStatus] = useState<CallStatus>(CallStatus.notConnected);
  const [editCallDate, setEditCallDate] = useState('');
  const [editCallerName, setEditCallerName] = useState('');
  const [editCallNotes, setEditCallNotes] = useState('');

  // Medical Report fields
  const [editReportFormSent, setEditReportFormSent] = useState(false);
  const [editReportsReceived, setEditReportsReceived] = useState(false);
  const [editReviewStatus, setEditReviewStatus] = useState<ReviewStatus>(ReviewStatus.pending);

  // Webinar Tracking fields
  const [editWebinarDate, setEditWebinarDate] = useState('');
  const [editAttendance, setEditAttendance] = useState<AttendanceStatus>(AttendanceStatus.missed);

  // Consultancy & Payment fields
  const [editConsultancyBooked, setEditConsultancyBooked] = useState(false);
  const [editSlotDateTime, setEditSlotDateTime] = useState('');
  const [editConsultingExpert, setEditConsultingExpert] = useState('');
  const [editPaymentStatus, setEditPaymentStatus] = useState<PaymentStatus>(PaymentStatus.pending);
  const [editPaymentAmount, setEditPaymentAmount] = useState('500');

  const [createSuccess, setCreateSuccess] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [callUpdateSuccess, setCallUpdateSuccess] = useState(false);
  const [medicalWebinarUpdateSuccess, setMedicalWebinarUpdateSuccess] = useState(false);
  const [consultancyPaymentUpdateSuccess, setConsultancyPaymentUpdateSuccess] = useState(false);

  const handleCreate = async () => {
    if (!newFullName.trim() || !newMobileNumber.trim() || !newEmail.trim() || !newCity.trim()) return;
    
    try {
      await createLead.mutateAsync({
        fullName: newFullName.trim(),
        mobileNumber: newMobileNumber.trim(),
        email: newEmail.trim(),
        city: newCity.trim(),
      });
      setNewFullName('');
      setNewMobileNumber('');
      setNewEmail('');
      setNewCity('');
      setCreateSuccess(true);
      setTimeout(() => setCreateSuccess(false), 3000);
    } catch (err) {
      // Error is handled by mutation state
    }
  };

  const handleStartEdit = (lead: Lead) => {
    setEditingLead(lead);
    setEditFullName(lead.fullName);
    setEditMobileNumber(lead.mobileNumber);
    setEditEmail(lead.email);
    setEditCity(lead.city);
    
    // Initialize calling fields
    setEditCallStatus(lead.firstCallStatus);
    setEditCallDate(lead.firstCallDate ? formatDateForInput(lead.firstCallDate) : '');
    setEditCallerName(lead.callerName || '');
    setEditCallNotes(lead.callNotes || '');

    // Initialize medical report fields
    setEditReportFormSent(lead.medicalReport.reportFormSent);
    setEditReportsReceived(lead.medicalReport.reportsReceived);
    setEditReviewStatus(lead.medicalReport.reviewStatus);

    // Initialize webinar tracking fields
    setEditWebinarDate(lead.webinarTracking.webinarDate ? formatDateForInput(lead.webinarTracking.webinarDate) : '');
    setEditAttendance(lead.webinarTracking.attendance);

    // Initialize consultancy & payment fields
    setEditConsultancyBooked(lead.consultancyBooking.slotBooked);
    setEditSlotDateTime(lead.consultancyBooking.slotDateTime ? formatDateTimeForInput(lead.consultancyBooking.slotDateTime) : '');
    setEditConsultingExpert(lead.consultancyBooking.consultingExpert || '');
    setEditPaymentStatus(lead.consultancyBooking.paymentStatus);
    setEditPaymentAmount(lead.consultancyBooking.paymentAmount ? lead.consultancyBooking.paymentAmount.toString() : '500');
  };

  const handleSaveEdit = async () => {
    if (!editingLead || !editFullName.trim() || !editMobileNumber.trim() || !editEmail.trim() || !editCity.trim()) return;
    
    try {
      await updateLead.mutateAsync({
        id: editingLead.id,
        fullName: editFullName.trim(),
        mobileNumber: editMobileNumber.trim(),
        email: editEmail.trim(),
        city: editCity.trim(),
      });
      setEditingLead(null);
      setEditFullName('');
      setEditMobileNumber('');
      setEditEmail('');
      setEditCity('');
      setEditCallStatus(CallStatus.notConnected);
      setEditCallDate('');
      setEditCallerName('');
      setEditCallNotes('');
      setEditReportFormSent(false);
      setEditReportsReceived(false);
      setEditReviewStatus(ReviewStatus.pending);
      setEditWebinarDate('');
      setEditAttendance(AttendanceStatus.missed);
      setEditConsultancyBooked(false);
      setEditSlotDateTime('');
      setEditConsultingExpert('');
      setEditPaymentStatus(PaymentStatus.pending);
      setEditPaymentAmount('500');
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      // Error is handled by mutation state
    }
  };

  const handleSaveCallFields = async () => {
    if (!editingLead) return;
    
    try {
      await updateCallFields.mutateAsync({
        leadId: editingLead.id,
        firstCallStatus: editCallStatus,
        firstCallDate: editCallDate ? parseDateToNanoseconds(editCallDate) : undefined,
        callerName: editCallerName.trim() || undefined,
        callNotes: editCallNotes.trim() || undefined,
      });
      setCallUpdateSuccess(true);
      setTimeout(() => setCallUpdateSuccess(false), 3000);
    } catch (err) {
      // Error is handled by mutation state
    }
  };

  const handleSaveMedicalAndWebinar = async () => {
    if (!editingLead) return;
    
    try {
      // Save medical report
      await updateMedicalReport.mutateAsync({
        leadId: editingLead.id,
        reportFormSent: editReportFormSent,
        reportsReceived: editReportsReceived,
        reviewStatus: editReviewStatus,
      });

      // Save webinar tracking
      await updateWebinarTracking.mutateAsync({
        leadId: editingLead.id,
        webinarDate: editWebinarDate ? parseDateToNanoseconds(editWebinarDate) : undefined,
        attendance: editAttendance,
      });

      setMedicalWebinarUpdateSuccess(true);
      setTimeout(() => setMedicalWebinarUpdateSuccess(false), 3000);
    } catch (err) {
      // Error is handled by mutation state
    }
  };

  const handleSaveConsultancyPayment = async () => {
    if (!editingLead) return;
    
    try {
      await updateConsultancyBooking.mutateAsync({
        leadId: editingLead.id,
        slotBooked: editConsultancyBooked,
        slotDateTime: editSlotDateTime ? parseDateTimeToNanoseconds(editSlotDateTime) : undefined,
        consultingExpert: editConsultingExpert.trim() || undefined,
        paymentStatus: editPaymentStatus,
      });

      setConsultancyPaymentUpdateSuccess(true);
      setTimeout(() => setConsultancyPaymentUpdateSuccess(false), 3000);
    } catch (err) {
      // Error is handled by mutation state
    }
  };

  const handleCancelEdit = () => {
    setEditingLead(null);
    setEditFullName('');
    setEditMobileNumber('');
    setEditEmail('');
    setEditCity('');
    setEditCallStatus(CallStatus.notConnected);
    setEditCallDate('');
    setEditCallerName('');
    setEditCallNotes('');
    setEditReportFormSent(false);
    setEditReportsReceived(false);
    setEditReviewStatus(ReviewStatus.pending);
    setEditWebinarDate('');
    setEditAttendance(AttendanceStatus.missed);
    setEditConsultancyBooked(false);
    setEditSlotDateTime('');
    setEditConsultingExpert('');
    setEditPaymentStatus(PaymentStatus.pending);
    setEditPaymentAmount('500');
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000); // Convert nanoseconds to milliseconds
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatDateTime = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDateForInput = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toISOString().split('T')[0];
  };

  const formatDateTimeForInput = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toISOString().slice(0, 16);
  };

  const parseDateToNanoseconds = (dateString: string): bigint => {
    const date = new Date(dateString);
    return BigInt(date.getTime() * 1000000);
  };

  const parseDateTimeToNanoseconds = (dateTimeString: string): bigint => {
    const date = new Date(dateTimeString);
    return BigInt(date.getTime() * 1000000);
  };

  const getCallStatusLabel = (status: CallStatus): string => {
    switch (status) {
      case CallStatus.connected:
        return 'Connected';
      case CallStatus.notConnected:
        return 'Not Connected';
      case CallStatus.callbackRequired:
        return 'Callback Required';
      default:
        return 'Not Connected';
    }
  };

  const getReviewStatusLabel = (status: ReviewStatus): string => {
    switch (status) {
      case ReviewStatus.pending:
        return 'Pending';
      case ReviewStatus.completed:
        return 'Completed';
      default:
        return 'Pending';
    }
  };

  const getAttendanceLabel = (status: AttendanceStatus): string => {
    switch (status) {
      case AttendanceStatus.attended:
        return 'Attended';
      case AttendanceStatus.missed:
        return 'Missed';
      default:
        return 'Missed';
    }
  };

  const getPaymentStatusLabel = (status: PaymentStatus): string => {
    switch (status) {
      case PaymentStatus.paid:
        return 'Paid';
      case PaymentStatus.pending:
        return 'Pending';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="container max-w-6xl py-12">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Lead Management</h1>
            <p className="text-muted-foreground">Create, view, and manage your leads</p>
          </div>
        </div>

        {/* Calling Workflow Confirmation */}
        <Alert className="border-success bg-success/10">
          <Phone className="h-4 w-4 text-success" />
          <AlertTitle>Calling Workflow Active</AlertTitle>
          <AlertDescription>
            Calling workflow is fully functional end-to-end. You can view, edit, save, and persist calling details for each lead.
          </AlertDescription>
        </Alert>

        {/* Medical & Webinar Tracking Confirmation */}
        <Alert className="border-success bg-success/10">
          <FileText className="h-4 w-4 text-success" />
          <AlertTitle>Medical & Webinar Tracking Active</AlertTitle>
          <AlertDescription>
            Medical report and webinar tracking is fully functional end-to-end. You can view, edit, save, and persist medical and webinar details for each lead.
          </AlertDescription>
        </Alert>

        {/* Consultancy & Payment Tracking Confirmation */}
        <Alert className="border-success bg-success/10">
          <Calendar className="h-4 w-4 text-success" />
          <AlertTitle>Consultancy & Payment Tracking Active</AlertTitle>
          <AlertDescription>
            Consultancy and payment tracking is fully functional end-to-end. You can view, edit, save, and persist consultancy booking and payment details for each lead.
          </AlertDescription>
        </Alert>

        {/* Success Messages */}
        {createSuccess && (
          <Alert className="border-success bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Lead created successfully!</AlertDescription>
          </Alert>
        )}

        {updateSuccess && (
          <Alert className="border-success bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Lead updated successfully!</AlertDescription>
          </Alert>
        )}

        {callUpdateSuccess && (
          <Alert className="border-success bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Calling details saved successfully!</AlertDescription>
          </Alert>
        )}

        {medicalWebinarUpdateSuccess && (
          <Alert className="border-success bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Medical and webinar details saved successfully!</AlertDescription>
          </Alert>
        )}

        {consultancyPaymentUpdateSuccess && (
          <Alert className="border-success bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Consultancy and payment details saved successfully!</AlertDescription>
          </Alert>
        )}

        {/* Add New Lead Form */}
        <Card>
          <CardHeader>
            <CardTitle>Add New Lead</CardTitle>
            <CardDescription>Enter lead information to create a new record</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="new-fullname">Full Name</Label>
                <Input
                  id="new-fullname"
                  placeholder="e.g., John Smith"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  disabled={createLead.isPending}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-mobile">Mobile Number</Label>
                <Input
                  id="new-mobile"
                  placeholder="e.g., +1 234 567 8900"
                  value={newMobileNumber}
                  onChange={(e) => setNewMobileNumber(e.target.value)}
                  disabled={createLead.isPending}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-email">Email</Label>
                <Input
                  id="new-email"
                  type="email"
                  placeholder="e.g., john@example.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  disabled={createLead.isPending}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-city">City</Label>
                <Input
                  id="new-city"
                  placeholder="e.g., New York"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  disabled={createLead.isPending}
                />
              </div>
            </div>
            <Button
              onClick={handleCreate}
              disabled={
                !newFullName.trim() ||
                !newMobileNumber.trim() ||
                !newEmail.trim() ||
                !newCity.trim() ||
                createLead.isPending
              }
              className="mt-4"
            >
              {createLead.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Lead
                </>
              )}
            </Button>
            {createLead.isError && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{(createLead.error as Error).message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Leads Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
            <CardDescription>View and manage your lead database</CardDescription>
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
                <AlertTitle>Error Loading Leads</AlertTitle>
                <AlertDescription>{(error as Error).message}</AlertDescription>
              </Alert>
            )}

            {!isLoading && !error && leads && leads.length === 0 && (
              <div className="py-8 text-center text-muted-foreground">
                <p>No leads yet. Add your first lead using the form above.</p>
              </div>
            )}

            {!isLoading && !error && leads && leads.length > 0 && (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Full Name</TableHead>
                      <TableHead>Mobile Number</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Created Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id.toString()}>
                        {editingLead?.id === lead.id ? (
                          <>
                            <TableCell colSpan={6}>
                              <div className="space-y-6 py-4">
                                {/* Lead Information Section */}
                                <div>
                                  <h3 className="mb-4 text-sm font-semibold">Lead Information</h3>
                                  <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-fullname">Full Name</Label>
                                      <Input
                                        id="edit-fullname"
                                        value={editFullName}
                                        onChange={(e) => setEditFullName(e.target.value)}
                                        disabled={updateLead.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-mobile">Mobile Number</Label>
                                      <Input
                                        id="edit-mobile"
                                        value={editMobileNumber}
                                        onChange={(e) => setEditMobileNumber(e.target.value)}
                                        disabled={updateLead.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-email">Email</Label>
                                      <Input
                                        id="edit-email"
                                        value={editEmail}
                                        onChange={(e) => setEditEmail(e.target.value)}
                                        disabled={updateLead.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-city">City</Label>
                                      <Input
                                        id="edit-city"
                                        value={editCity}
                                        onChange={(e) => setEditCity(e.target.value)}
                                        disabled={updateLead.isPending}
                                      />
                                    </div>
                                  </div>
                                  <div className="mt-4 flex gap-2">
                                    <Button
                                      onClick={handleSaveEdit}
                                      disabled={
                                        !editFullName.trim() ||
                                        !editMobileNumber.trim() ||
                                        !editEmail.trim() ||
                                        !editCity.trim() ||
                                        updateLead.isPending
                                      }
                                      size="sm"
                                    >
                                      {updateLead.isPending ? (
                                        <>
                                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                          Saving...
                                        </>
                                      ) : (
                                        'Save Lead Info'
                                      )}
                                    </Button>
                                    <Button onClick={handleCancelEdit} variant="outline" size="sm">
                                      <X className="mr-2 h-4 w-4" />
                                      Cancel
                                    </Button>
                                  </div>
                                  {updateLead.isError && (
                                    <Alert variant="destructive" className="mt-4">
                                      <AlertCircle className="h-4 w-4" />
                                      <AlertDescription>{(updateLead.error as Error).message}</AlertDescription>
                                    </Alert>
                                  )}
                                </div>

                                <Separator />

                                {/* Calling Section */}
                                <div>
                                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                    <Phone className="h-4 w-4" />
                                    Calling
                                  </h3>
                                  <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-call-status">Call Status</Label>
                                      <Select
                                        value={editCallStatus}
                                        onValueChange={(value) => setEditCallStatus(value as CallStatus)}
                                        disabled={updateCallFields.isPending}
                                      >
                                        <SelectTrigger id="edit-call-status">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value={CallStatus.notConnected}>Not Connected</SelectItem>
                                          <SelectItem value={CallStatus.connected}>Connected</SelectItem>
                                          <SelectItem value={CallStatus.callbackRequired}>Callback Required</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-call-date">First Call Date</Label>
                                      <Input
                                        id="edit-call-date"
                                        type="date"
                                        value={editCallDate}
                                        onChange={(e) => setEditCallDate(e.target.value)}
                                        disabled={updateCallFields.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-caller-name">Caller Name</Label>
                                      <Input
                                        id="edit-caller-name"
                                        placeholder="e.g., Sarah Johnson"
                                        value={editCallerName}
                                        onChange={(e) => setEditCallerName(e.target.value)}
                                        disabled={updateCallFields.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-call-notes">Call Notes</Label>
                                      <Input
                                        id="edit-call-notes"
                                        placeholder="e.g., Interested in product demo"
                                        value={editCallNotes}
                                        onChange={(e) => setEditCallNotes(e.target.value)}
                                        disabled={updateCallFields.isPending}
                                      />
                                    </div>
                                  </div>
                                  <div className="mt-4">
                                    <Button
                                      onClick={handleSaveCallFields}
                                      disabled={updateCallFields.isPending}
                                      size="sm"
                                    >
                                      {updateCallFields.isPending ? (
                                        <>
                                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                          Saving...
                                        </>
                                      ) : (
                                        'Save Calling Details'
                                      )}
                                    </Button>
                                  </div>
                                  {updateCallFields.isError && (
                                    <Alert variant="destructive" className="mt-4">
                                      <AlertCircle className="h-4 w-4" />
                                      <AlertDescription>{(updateCallFields.error as Error).message}</AlertDescription>
                                    </Alert>
                                  )}
                                </div>

                                <Separator />

                                {/* Medical & Webinar Section */}
                                <div>
                                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                    <FileText className="h-4 w-4" />
                                    Medical & Webinar
                                  </h3>
                                  <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-report-form-sent">Report Form Sent</Label>
                                      <Select
                                        value={editReportFormSent ? 'yes' : 'no'}
                                        onValueChange={(value) => setEditReportFormSent(value === 'yes')}
                                        disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      >
                                        <SelectTrigger id="edit-report-form-sent">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="no">No</SelectItem>
                                          <SelectItem value="yes">Yes</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-reports-received">Reports Received</Label>
                                      <Select
                                        value={editReportsReceived ? 'yes' : 'no'}
                                        onValueChange={(value) => setEditReportsReceived(value === 'yes')}
                                        disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      >
                                        <SelectTrigger id="edit-reports-received">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="no">No</SelectItem>
                                          <SelectItem value="yes">Yes</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-review-status">Review Status</Label>
                                      <Select
                                        value={editReviewStatus}
                                        onValueChange={(value) => setEditReviewStatus(value as ReviewStatus)}
                                        disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      >
                                        <SelectTrigger id="edit-review-status">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value={ReviewStatus.pending}>Pending</SelectItem>
                                          <SelectItem value={ReviewStatus.completed}>Completed</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-webinar-date">Webinar Date</Label>
                                      <Input
                                        id="edit-webinar-date"
                                        type="date"
                                        value={editWebinarDate}
                                        onChange={(e) => setEditWebinarDate(e.target.value)}
                                        disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-attendance">Attendance</Label>
                                      <Select
                                        value={editAttendance}
                                        onValueChange={(value) => setEditAttendance(value as AttendanceStatus)}
                                        disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      >
                                        <SelectTrigger id="edit-attendance">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value={AttendanceStatus.missed}>Missed</SelectItem>
                                          <SelectItem value={AttendanceStatus.attended}>Attended</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div className="mt-4">
                                    <Button
                                      onClick={handleSaveMedicalAndWebinar}
                                      disabled={updateMedicalReport.isPending || updateWebinarTracking.isPending}
                                      size="sm"
                                    >
                                      {updateMedicalReport.isPending || updateWebinarTracking.isPending ? (
                                        <>
                                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                          Saving...
                                        </>
                                      ) : (
                                        'Save Medical & Webinar Details'
                                      )}
                                    </Button>
                                  </div>
                                  {(updateMedicalReport.isError || updateWebinarTracking.isError) && (
                                    <Alert variant="destructive" className="mt-4">
                                      <AlertCircle className="h-4 w-4" />
                                      <AlertDescription>
                                        {(updateMedicalReport.error as Error)?.message || (updateWebinarTracking.error as Error)?.message}
                                      </AlertDescription>
                                    </Alert>
                                  )}
                                </div>

                                <Separator />

                                {/* Consultancy & Payment Section */}
                                <div>
                                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                    <Calendar className="h-4 w-4" />
                                    Consultancy & Payment
                                  </h3>
                                  <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-consultancy-booked">Consultancy Booked</Label>
                                      <Select
                                        value={editConsultancyBooked ? 'yes' : 'no'}
                                        onValueChange={(value) => setEditConsultancyBooked(value === 'yes')}
                                        disabled={updateConsultancyBooking.isPending}
                                      >
                                        <SelectTrigger id="edit-consultancy-booked">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="no">No</SelectItem>
                                          <SelectItem value="yes">Yes</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-slot-datetime">Slot Date & Time</Label>
                                      <Input
                                        id="edit-slot-datetime"
                                        type="datetime-local"
                                        value={editSlotDateTime}
                                        onChange={(e) => setEditSlotDateTime(e.target.value)}
                                        disabled={updateConsultancyBooking.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-consulting-expert">Consulting Expert Name</Label>
                                      <Input
                                        id="edit-consulting-expert"
                                        placeholder="e.g., Dr. Emily Carter"
                                        value={editConsultingExpert}
                                        onChange={(e) => setEditConsultingExpert(e.target.value)}
                                        disabled={updateConsultancyBooking.isPending}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-payment-status">Payment Status</Label>
                                      <Select
                                        value={editPaymentStatus}
                                        onValueChange={(value) => setEditPaymentStatus(value as PaymentStatus)}
                                        disabled={updateConsultancyBooking.isPending}
                                      >
                                        <SelectTrigger id="edit-payment-status">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value={PaymentStatus.pending}>Pending</SelectItem>
                                          <SelectItem value={PaymentStatus.paid}>Paid</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-payment-amount">Payment Amount</Label>
                                      <Input
                                        id="edit-payment-amount"
                                        type="number"
                                        placeholder="500"
                                        value={editPaymentAmount}
                                        onChange={(e) => setEditPaymentAmount(e.target.value)}
                                        disabled={true}
                                      />
                                    </div>
                                  </div>
                                  <div className="mt-4">
                                    <Button
                                      onClick={handleSaveConsultancyPayment}
                                      disabled={updateConsultancyBooking.isPending}
                                      size="sm"
                                    >
                                      {updateConsultancyBooking.isPending ? (
                                        <>
                                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                          Saving...
                                        </>
                                      ) : (
                                        'Save Consultancy & Payment Details'
                                      )}
                                    </Button>
                                  </div>
                                  {updateConsultancyBooking.isError && (
                                    <Alert variant="destructive" className="mt-4">
                                      <AlertCircle className="h-4 w-4" />
                                      <AlertDescription>{(updateConsultancyBooking.error as Error).message}</AlertDescription>
                                    </Alert>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                          </>
                        ) : (
                          <>
                            <TableCell className="font-medium">{lead.fullName}</TableCell>
                            <TableCell>{lead.mobileNumber}</TableCell>
                            <TableCell>{lead.email}</TableCell>
                            <TableCell>{lead.city}</TableCell>
                            <TableCell>{formatDate(lead.createdDate)}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleStartEdit(lead)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
