import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MedicalReportUpdate {
    reportsReceived: boolean;
    reportFormSent: boolean;
    reviewStatus: ReviewStatus;
    leadId: bigint;
}
export interface AdminUser {
    status: RoleStatus;
    role: UserRole;
    email: string;
}
export type Time = bigint;
export interface LeadUpdate {
    city: string;
    fullName: string;
    mobileNumber: string;
    email: string;
    leadId: bigint;
}
export interface ConsultancyBookingUpdate {
    paymentStatus: PaymentStatus;
    slotDateTime?: Time;
    leadId: bigint;
    slotBooked: boolean;
    consultingExpert?: string;
}
export interface ConsultancyBooking {
    paymentStatus: PaymentStatus;
    slotDateTime?: Time;
    slotBooked: boolean;
    paymentAmount: bigint;
    consultingExpert?: string;
}
export interface Lead {
    id: bigint;
    callNotes?: string;
    callerName?: string;
    webinarTracking: WebinarTracking;
    city: string;
    createdDate: Time;
    firstCallStatus: CallStatus;
    fullName: string;
    mobileNumber: string;
    firstCallDate?: Time;
    email: string;
    medicalReport: MedicalReport;
    consultancyBooking: ConsultancyBooking;
}
export interface Entry {
    key: string;
    value: string;
}
export interface CallUpdate {
    callNotes?: string;
    callerName?: string;
    firstCallStatus: CallStatus;
    firstCallDate?: Time;
    leadId: bigint;
}
export interface WebinarTrackingUpdate {
    webinarDate?: Time;
    attendance: AttendanceStatus;
    leadId: bigint;
}
export interface WebinarTracking {
    webinarDate?: Time;
    attendance: AttendanceStatus;
}
export interface MedicalReport {
    reportsReceived: boolean;
    reportFormSent: boolean;
    reviewStatus: ReviewStatus;
}
export enum AttendanceStatus {
    attended = "attended",
    missed = "missed"
}
export enum CallStatus {
    callbackRequired = "callbackRequired",
    notConnected = "notConnected",
    connected = "connected"
}
export enum PaymentStatus {
    pending = "pending",
    paid = "paid"
}
export enum ReviewStatus {
    pending = "pending",
    completed = "completed"
}
export enum RoleStatus {
    active = "active",
    inactive = "inactive"
}
export enum UserRole {
    callingExecutive = "callingExecutive",
    programManager = "programManager",
    superAdmin = "superAdmin",
    medicalTeam = "medicalTeam",
    consultingExpert = "consultingExpert"
}
export interface backendInterface {
    createAdminUser(email: string, role: UserRole): Promise<void>;
    createEntry(key: string, value: string): Promise<void>;
    createLead(fullName: string, mobileNumber: string, email: string, city: string): Promise<bigint>;
    deleteEntry(key: string): Promise<void>;
    ensureSuperAdmin(email: string): Promise<void>;
    getAllAdminUsers(): Promise<Array<AdminUser>>;
    getAllEntries(): Promise<Array<Entry>>;
    getAllLeads(): Promise<Array<Lead>>;
    getEntry(key: string): Promise<string>;
    getLead(id: bigint): Promise<Lead>;
    getLeadsByCallStatus(status: CallStatus): Promise<Array<Lead>>;
    getLeadsByConsultancyBookingStatus(slotBooked: boolean): Promise<Array<Lead>>;
    getUserRole(email: string): Promise<UserRole | null>;
    setUserRole(email: string, role: UserRole): Promise<void>;
    updateAdminUserStatus(email: string, status: RoleStatus): Promise<void>;
    updateAllCallFields(callUpdate: CallUpdate): Promise<void>;
    updateCallStatus(leadId: bigint, status: CallStatus): Promise<void>;
    updateConsultancyBooking(bookingUpdate: ConsultancyBookingUpdate): Promise<void>;
    updateEntry(key: string, value: string): Promise<void>;
    updateLead(leadUpdate: LeadUpdate): Promise<void>;
    updateMedicalReport(medicalUpdate: MedicalReportUpdate): Promise<void>;
    updateWebinarTracking(webinarUpdate: WebinarTrackingUpdate): Promise<void>;
}
