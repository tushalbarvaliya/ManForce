import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Home,
  Package,
  Pen,
  Plane,
  Plus,
  Printer,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  Wallet,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ---------------------------------------------------------------------------
// Data model
//
// Field list per spec (Aadhaar Card, PAN Card, and State removed everywhere):
//   hrCode (auto), fullName, email, phoneNumber, profession, company (opt),
//   nationality, religion, idVisaNumber (+expiry), passportNumber (+expiry),
//   dateOfBirth, age (auto), healthCardNumber (+expiry), insuranceNumber,
//   dateOfJoining, replacementFor (opt)
//
// All the original record-keeping tabs (Documents, Attendance, Leave,
// Payroll, Insurance, Assets, Accommodation, Transportation, Incident Log)
// are restored. Where a tab already covered a spec field it is reused as-is;
// only missing fields were added — nothing pre-existing was deleted.
// ---------------------------------------------------------------------------

type WorkerStatus = "Approved" | "Pending" | "Rejected";

type IncidentStatus = "Open" | "Under Review" | "Closed";

export interface WorkerDocument {
  docName: string;
  docBase64: string;
  docExtention: string;
}

export interface WorkerIncident {
  date: string;
  type: string;
  description: string;
  status: IncidentStatus | string;
}

export interface PayrollInfo {
  basicSalary: string;
  payChannel: string;
  wpsStatus: string;
}

export interface InsuranceInfo {
  provider: string;
  policyNo: string;
  healthCardNo: string;
  coverage: string;
  expiry: string;
}

export interface Worker {
  id: string;
  hrCode: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  qatarPhoneNumber: string;
  homePhoneNumber: string;
  gender: string;
  profession: string;
  designation: string;
  company: string;
  workingSite: string;
  nationality: string;
  religion: string;
  idVisaNumber: string;
  idVisaExpiry: string;
  passportNumber: string;
  passportExpiry: string;
  dateOfBirth: string;
  age: string;
  healthCardNumber: string;
  healthCardExpiry: string;
  insuranceNumber: string;
  firstArrivalDate: string;
  dateOfJoining: string;
  replacementFor: string;
  salaryType: string;
  status: WorkerStatus | string;
  availability: string;
  documents: WorkerDocument[];
  incidents: WorkerIncident[];
  insuranceInfo?: InsuranceInfo;
  payrollInfo: PayrollInfo;
}

const emptyWorker = (): Worker => ({
  id: "",
  hrCode: "",
  fullName: "",
  email: "",
  phoneNumber: "",
  qatarPhoneNumber: "",
  homePhoneNumber: "",
  gender: "",
  profession: "",
  designation: "",
  company: "",
  workingSite: "",
  nationality: "",
  religion: "",
  idVisaNumber: "",
  idVisaExpiry: "",
  passportNumber: "",
  passportExpiry: "",
  dateOfBirth: "",
  age: "",
  healthCardNumber: "",
  healthCardExpiry: "",
  insuranceNumber: "",
  firstArrivalDate: "",
  dateOfJoining: "",
  replacementFor: "",
  salaryType: "",
  status: "Pending",
  availability: "Available",
  documents: [],
  incidents: [],
  insuranceInfo: undefined,
  payrollInfo: {
    basicSalary: "",
    payChannel: "",
    wpsStatus: "",
  },
});

let hrCodeCounter = 13009;
const nextHrCode = (): string => String(hrCodeCounter++);

const initialWorkers: Worker[] = [
  {
    ...emptyWorker(),
    id: "w1",
    hrCode: "13008",
    fullName: "MD Shamim MD Abdul Aziz",
    email: "shamim.aziz@example.com",
    phoneNumber: "97440001234",
    qatarPhoneNumber: "97440001234",
    homePhoneNumber: "8801711223344",
    gender: "Male",
    profession: "Helper",
    designation: "Site Helper",
    company: "PWA Contracting",
    workingSite: "West Bay Tower Project",
    nationality: "Bangladesh",
    religion: "Islam",
    idVisaNumber: "29205034008",
    idVisaExpiry: "2026-02-28",
    passportNumber: "A04958827",
    passportExpiry: "2032-10-01",
    dateOfBirth: "1994-05-12",
    age: "31",
    healthCardNumber: "HC-13008",
    healthCardExpiry: "2026-12-31",
    insuranceNumber: "1512",
    firstArrivalDate: "2024-06-05",
    dateOfJoining: "2024-06-10",
    replacementFor: "",
    salaryType: "Monthly",
    status: "Approved",
    availability: "On Notice",
    documents: [
      { docName: "Passport", docBase64: "mock", docExtention: "pdf" },
      { docName: "Qatar ID", docBase64: "mock", docExtention: "pdf" },
    ],
    incidents: [
      {
        date: "22-Aug-2025",
        type: "Minor Injury",
        description: "Hand strain while loading equipment",
        status: "Closed",
      },
    ],
  },
  {
    ...emptyWorker(),
    id: "w2",
    hrCode: "13120",
    fullName: "Ramesh Thapa",
    email: "ramesh.thapa@example.com",
    phoneNumber: "97455567890",
    qatarPhoneNumber: "97455567890",
    homePhoneNumber: "9779841122334",
    gender: "Male",
    profession: "Heavy Driver",
    designation: "Senior Driver",
    company: "Logistics Division",
    workingSite: "Central Warehouse",
    nationality: "Nepal",
    religion: "Hindu",
    idVisaNumber: "",
    idVisaExpiry: "",
    passportNumber: "20112233",
    passportExpiry: "2029-01-15",
    dateOfBirth: "1990-01-01",
    age: "36",
    healthCardNumber: "",
    healthCardExpiry: "",
    insuranceNumber: "",
    firstArrivalDate: "2023-02-20",
    dateOfJoining: "2023-03-01",
    replacementFor: "",
    salaryType: "Monthly",
    status: "Pending",
    availability: "Available",
    documents: [],
    incidents: [],
  },
  {
    ...emptyWorker(),
    id: "w3",
    hrCode: "13207",
    fullName: "Sunil Rai",
    email: "sunil.rai@example.com",
    phoneNumber: "97489898989",
    qatarPhoneNumber: "97489898989",
    homePhoneNumber: "9779861234567",
    gender: "Male",
    profession: "Electrician",
    designation: "Maintenance Electrician",
    company: "Facilities Maintenance",
    workingSite: "Camp 4 Facilities",
    nationality: "Nepal",
    religion: "Hindu",
    idVisaNumber: "",
    idVisaExpiry: "",
    passportNumber: "",
    passportExpiry: "",
    dateOfBirth: "1996-11-03",
    age: "29",
    healthCardNumber: "",
    healthCardExpiry: "",
    insuranceNumber: "",
    firstArrivalDate: "2024-01-10",
    dateOfJoining: "2024-01-20",
    replacementFor: "",
    salaryType: "Monthly",
    status: "Rejected",
    availability: "Not Available",
    documents: [],
    incidents: [],
  },
];

const statusStyles: Record<string, string> = {
  Valid: "bg-chart-4/15 text-chart-4",
  Assigned: "bg-chart-4/15 text-chart-4",
  Approved: "bg-chart-4/15 text-chart-4",
  Paid: "bg-chart-4/15 text-chart-4",
  Present: "bg-chart-4/15 text-chart-4",
  Closed: "bg-chart-4/15 text-chart-4",
  "Expiring Soon": "bg-chart-2/15 text-chart-2",
  Pending: "bg-chart-2/15 text-chart-2",
  Late: "bg-chart-2/15 text-chart-2",
  Open: "bg-chart-2/15 text-chart-2",
  "Under Review": "bg-chart-2/15 text-chart-2",
  Expired: "bg-destructive/15 text-destructive",
  Absent: "bg-destructive/15 text-destructive",
  Rejected: "bg-destructive/15 text-destructive",
};

const StatusPill = ({ status }: { status: string }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
      statusStyles[status] ?? "bg-muted text-muted-foreground"
    }`}
  >
    {status}
  </span>
);

function calcAge(dob: string): string {
  if (!dob) return "";
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return String(age);
}

// ---------------------------------------------------------------------------
// Derived / mock records for the read-only record-keeping tabs. This mirrors
// the original wireframe's tab data, keyed off the new worker shape.
// ---------------------------------------------------------------------------

interface DocumentRow {
  name: string;
  number: string;
  issue: string;
  expiry: string;
  status: string;
}

interface LeaveBalance {
  label: string;
  used: number;
  total: number;
}

interface LeaveHistoryRow {
  type: string;
  from: string;
  to: string;
  days: number;
  status: string;
}

interface AttendanceSummaryItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

interface AttendanceRow {
  date: string;
  in: string;
  out: string;
  hours: string;
  status: string;
}

interface Payslip {
  month: string;
  basic: string;
  allowances: string;
  deductions: string;
  net: string;
  status: string;
}

interface AssetRow {
  asset: string;
  serial: string;
  issued: string;
  condition: string;
  status: string;
}

interface AccommodationInfo {
  campName: string;
  roomNo: string;
  bedNo: string;
  checkIn: string;
  campBoss: string;
}

interface TransportationInfo {
  route: string;
  vehicleNo: string;
  driver: string;
  pickupPoint: string;
  shiftTiming: string;
}

interface DerivedRecord {
  documentsData: DocumentRow[];
  leaveBalances: LeaveBalance[];
  leaveHistory: LeaveHistoryRow[];
  attendanceSummary: AttendanceSummaryItem[];
  attendanceRows: AttendanceRow[];
  payslips: Payslip[];
  assetsData: AssetRow[];
  defaultInsuranceInfo: InsuranceInfo;
  accommodationInfo: AccommodationInfo;
  transportationInfo: TransportationInfo;
  defaultPayrollInfo: PayrollInfo;
}

function buildDerivedRecord(worker: Worker): DerivedRecord {
  const seed = (worker.hrCode || worker.id)
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const documentsData: DocumentRow[] = [
    {
      name: "Passport",
      number: worker.passportNumber || "—",
      issue: "24-Nov-2022",
      expiry: worker.passportExpiry || "—",
      status: "Valid",
    },
    {
      name: "ID / Work Visa",
      number: worker.idVisaNumber || "—",
      issue: "10-Jun-2024",
      expiry: worker.idVisaExpiry || "—",
      status: seed % 3 === 0 ? "Expiring Soon" : "Valid",
    },
    {
      name: "Employment Contract",
      number: `EC-${worker.hrCode}`,
      issue: "10-Jun-2024",
      expiry: "09-Jun-2027",
      status: "Valid",
    },
  ];

  const leaveBalances: LeaveBalance[] = [
    { label: "Annual Leave", used: seed % 60, total: 90 },
    { label: "Sick Leave", used: seed % 10, total: 15 },
    { label: "Emergency Leave", used: seed % 4, total: 5 },
  ];

  const leaveHistory: LeaveHistoryRow[] = [
    {
      type: "Vacation",
      from: "12-Mar-2026",
      to: "10-Jun-2026",
      days: 75,
      status: worker.status === "Approved" ? "Approved" : "Pending",
    },
    {
      type: "Sick Leave",
      from: "02-Jan-2026",
      to: "03-Jan-2026",
      days: 2,
      status: "Approved",
    },
  ];

  const attendanceSummary: AttendanceSummaryItem[] = [
    { label: "Days Present", value: String(20 + (seed % 8)), icon: CheckCircle2 },
    { label: "Days Absent", value: String(seed % 3), icon: XCircle },
    { label: "Overtime (hrs)", value: (seed % 25).toFixed(1), icon: Clock },
    { label: "Late Marks", value: String(seed % 4), icon: AlertTriangle },
  ];

  const attendanceRows: AttendanceRow[] = [
    { date: "10-Feb-2026", in: "06:58", out: "18:10", hours: "11.2", status: "Present" },
    { date: "09-Feb-2026", in: "07:02", out: "18:05", hours: "11.0", status: "Present" },
    {
      date: "08-Feb-2026",
      in: "—",
      out: "—",
      hours: "0.0",
      status: seed % 2 === 0 ? "Absent" : "Present",
    },
    { date: "07-Feb-2026", in: "07:15", out: "18:00", hours: "10.8", status: "Late" },
  ];

  const payslips: Payslip[] = [
    {
      month: "Jan 2026",
      basic: "1,000.00",
      allowances: "250.00",
      deductions: "50.00",
      net: "1,200.00",
      status: "Paid",
    },
    {
      month: "Dec 2025",
      basic: "1,000.00",
      allowances: "250.00",
      deductions: "50.00",
      net: "1,200.00",
      status: "Paid",
    },
  ];

  const assetsData: AssetRow[] = [
    { asset: "Mobile Phone", serial: `MB-${worker.hrCode}`, issued: "12-Jun-2024", condition: "Good", status: "Assigned" },
    { asset: "Site ID Card", serial: `ID-${worker.hrCode}`, issued: "12-Jun-2024", condition: "Good", status: "Assigned" },
  ];

  return {
    documentsData,
    leaveBalances,
    leaveHistory,
    attendanceSummary,
    attendanceRows,
    payslips,
    assetsData,
    defaultInsuranceInfo: {
      provider: "Qatar Health Insurance Co.",
      policyNo: `QHI-${worker.hrCode}-2026`,
      healthCardNo: worker.healthCardNumber || `HC-${worker.hrCode}`,
      coverage: "Standard – Inpatient & Outpatient",
      expiry: worker.healthCardExpiry || "31-Dec-2026",
    },
    accommodationInfo: {
      campName: "Camp 4 – Industrial Area",
      roomNo: `R-${100 + (seed % 40)}`,
      bedNo: `B-${1 + (seed % 6)}`,
      checkIn: worker.dateOfJoining || "—",
      campBoss: "Dhan Prasad",
    },
    transportationInfo: {
      route: "Camp 4 → Work Site",
      vehicleNo: `QA-${44000 + seed}`,
      driver: "Ramesh Thapa",
      pickupPoint: "Camp 4 Main Gate",
      shiftTiming: "06:30 AM / 06:30 PM",
    },
    defaultPayrollInfo: {
      basicSalary: "1,000.00 QAR",
      payChannel: "CBQ PayCard",
      wpsStatus: "Enrolled · Jan 2026",
    },
  };
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------
const SectionTitle = ({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon?: LucideIcon;
}) => (
  <div className="mb-4 flex items-center gap-2">
    <span className="h-4 w-1 rounded-full bg-primary" />
    {Icon && <Icon className="h-4 w-4 text-primary" />}
    <h3 className="text-base font-semibold text-foreground">{children}</h3>
  </div>
);

const Field = ({
  label,
  value,
  className = "",
}: {
  label: string;
  value?: string | null;
  className?: string;
}) => (
  <div className={className}>
    <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
      {label}
    </Label>
    <Input
      readOnly
      value={value || "—"}
      className="mt-1.5 cursor-default border-border bg-muted/30 text-sm font-medium text-foreground focus-visible:ring-0"
    />
  </div>
);

const EditableField = ({
  label,
  value,
  onChange,
  className = "",
  placeholder,
  type = "text",
  required = false,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  error?: string;
}) => (
  <div className={className}>
    <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
      {label} {required && <span className="text-destructive">*</span>}
    </Label>
    <Input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1.5 text-sm font-medium text-foreground"
    />
    {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
  </div>
);

const SummaryStat = ({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) => (
  <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
      <Icon className="h-4 w-4" />
    </div>
    <div>
      <p className="text-lg font-semibold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  </div>
);

const InfoRow = ({ label, value }: { label: string; value?: string | null }) => (
  <div className="flex items-center justify-between py-2 text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-foreground">{value || "—"}</span>
  </div>
);

interface PrimaryTab {
  id: string;
  label: string;
}

const primaryTabs: PrimaryTab[] = [
  { id: "hr", label: "Personal & HR Info" },
  { id: "documents", label: "Documents & Expiry" },
  { id: "attendance", label: "Attendance & Timesheet" },
  { id: "leave", label: "Leave Records" },
  { id: "payroll", label: "Payroll & Salary" },
  { id: "insurance", label: "Insurance & Health Card" },
  { id: "assets", label: "Asset Assignment" },
  { id: "accommodation", label: "Accommodation" },
  { id: "transportation", label: "Transportation" },
  { id: "incident", label: "Incident Log" },
];

type ValidationErrors = Partial<Record<keyof Worker, string>>;

function validateWorker(draft: Worker): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!draft.fullName.trim()) errors.fullName = "Full name is required";
  if (!/^\S+@\S+\.\S+$/.test(draft.email)) errors.email = "Enter a valid email";
  if (!draft.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
  if (!draft.nationality.trim()) errors.nationality = "Nationality is required";
  if (!draft.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
  if (!draft.profession.trim()) errors.profession = "Profession is required";
  if (!draft.dateOfJoining) errors.dateOfJoining = "Date of joining is required";
  return errors;
}

// ---------------------------------------------------------------------------
// Shared field set for Personal / Professional / Identification — used by
// both the Add Worker page and the Edit Worker dialog's first tab.
// ---------------------------------------------------------------------------
function PersonalProfessionalFields({
  draft,
  setDraft,
  errors,
}: {
  draft: Worker;
  setDraft: Dispatch<SetStateAction<Worker>>;
  errors: ValidationErrors;
}) {
  const update = (key: keyof Worker) => (value: string) =>
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "dateOfBirth") next.age = calcAge(value);
      return next;
    });

  return (
    <div className="space-y-8">
      <div>
        <SectionTitle icon={User}>Personal Information</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="HR Code" value={draft.hrCode || "Auto-generated on save"} />
          <EditableField label="Full Name" required value={draft.fullName} onChange={update("fullName")} placeholder="John Doe" error={errors.fullName} />
          <EditableField label="Email" required type="email" value={draft.email} onChange={update("email")} placeholder="john.doe@example.com" error={errors.email} />
          <EditableField label="Phone Number" required value={draft.phoneNumber} onChange={update("phoneNumber")} placeholder="97400001234" error={errors.phoneNumber} />
          <EditableField label="Qatar Phone Number" value={draft.qatarPhoneNumber} onChange={update("qatarPhoneNumber")} placeholder="97400001234" />
          <EditableField label="Home Phone Number" value={draft.homePhoneNumber} onChange={update("homePhoneNumber")} placeholder="(country code + number)" />
          <div>
            <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Gender
            </Label>
            <Select value={draft.gender} onValueChange={update("gender")}>
              <SelectTrigger className="mt-1.5 w-full">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <EditableField label="Nationality" required value={draft.nationality} onChange={update("nationality")} placeholder="Bangladesh" error={errors.nationality} />
          <EditableField label="Religion" value={draft.religion} onChange={update("religion")} placeholder="Islam" />
          <EditableField label="Date of Birth" required type="date" value={draft.dateOfBirth} onChange={update("dateOfBirth")} error={errors.dateOfBirth} />
          <Field label="Age" value={draft.age} />
          <EditableField label="First Arrival Date" type="date" value={draft.firstArrivalDate} onChange={update("firstArrivalDate")} />
          <EditableField label="Availability" value={draft.availability} onChange={update("availability")} placeholder="Available" />
          <div>
            <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Current Status
            </Label>
            <Select value={draft.status} onValueChange={update("status")}>
              <SelectTrigger className="mt-1.5 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <SectionTitle icon={Wallet}>Professional Information</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <EditableField label="Profession" required value={draft.profession} onChange={update("profession")} placeholder="Helper, Driver, Electrician..." error={errors.profession} />
          <EditableField label="Designation" value={draft.designation} onChange={update("designation")} placeholder="Site Helper, Senior Driver..." />
          <EditableField label="Company" value={draft.company} onChange={update("company")} placeholder="(optional)" />
          <EditableField label="Working Site" value={draft.workingSite} onChange={update("workingSite")} placeholder="Project / site name" />
          <EditableField label="Date of Joining" required type="date" value={draft.dateOfJoining} onChange={update("dateOfJoining")} error={errors.dateOfJoining} />
          <div>
            <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Salary Type
            </Label>
            <Select value={draft.salaryType} onValueChange={update("salaryType")}>
              <SelectTrigger className="mt-1.5 w-full">
                <SelectValue placeholder="Select salary type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Weekly">Weekly</SelectItem>
                <SelectItem value="Daily">Daily</SelectItem>
                <SelectItem value="Hourly">Hourly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <EditableField label="Replacement For" value={draft.replacementFor} onChange={update("replacementFor")} placeholder="(optional) HR code of replaced worker" className="sm:col-span-3" />
        </div>
      </div>

      <Separator />

      <div>
        <SectionTitle icon={ShieldCheck}>Identification & Insurance</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <EditableField label="ID / Visa No." value={draft.idVisaNumber} onChange={update("idVisaNumber")} placeholder="(if any)" />
          <EditableField label="ID / Visa Expiry" type="date" value={draft.idVisaExpiry} onChange={update("idVisaExpiry")} />
          <div />
          <EditableField label="Passport No." value={draft.passportNumber} onChange={update("passportNumber")} placeholder="(if have)" />
          <EditableField label="Passport Expiry" type="date" value={draft.passportExpiry} onChange={update("passportExpiry")} />
          <div />
          <EditableField label="Health Card No." value={draft.healthCardNumber} onChange={update("healthCardNumber")} placeholder="(if have)" />
          <EditableField label="Health Card Expiry" type="date" value={draft.healthCardExpiry} onChange={update("healthCardExpiry")} />
          <div />
          <EditableField label="Insurance No." value={draft.insuranceNumber} onChange={update("insuranceNumber")} />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Payroll fields (editable) — used by the Edit Worker dialog's Payroll tab.
// ---------------------------------------------------------------------------
function PayrollFields({
  payrollInfo,
  setPayrollInfo,
}: {
  payrollInfo: PayrollInfo;
  setPayrollInfo: Dispatch<SetStateAction<PayrollInfo>>;
}) {
  const update = (key: keyof PayrollInfo) => (value: string) =>
    setPayrollInfo((prev) => ({ ...prev, [key]: value }));

  return (
    <div>
      <SectionTitle icon={Wallet}>Payroll Information</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <EditableField
          label="Basic Salary (QAR)"
          value={payrollInfo.basicSalary}
          onChange={update("basicSalary")}
          placeholder="1,000.00 QAR"
        />
        <EditableField
          label="Pay Channel"
          value={payrollInfo.payChannel}
          onChange={update("payChannel")}
          placeholder="CBQ PayCard"
        />
        <EditableField
          label="WPS Status (MOI)"
          value={payrollInfo.wpsStatus}
          onChange={update("wpsStatus")}
          placeholder="Enrolled · Jan 2026"
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Documents tab fields (editable, for the Edit dialog) — file upload list.
// ---------------------------------------------------------------------------
const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

function DocumentsEditor({
  documents,
  setDocuments,
}: {
  documents: WorkerDocument[];
  setDocuments: Dispatch<SetStateAction<WorkerDocument[]>>;
}) {
  const addDocument = () =>
    setDocuments((prev) => [...prev, { docName: "", docBase64: "", docExtention: "" }]);
  const removeDocument = (index: number) =>
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  const updateDocument = (index: number, patch: Partial<WorkerDocument>) =>
    setDocuments((prev) => prev.map((d, i) => (i === index ? { ...d, ...patch } : d)));

  const handleFileChange = async (index: number, file?: File | null) => {
    if (!file) return;
    const base64 = await fileToBase64(file);
    const extension = file.name.split(".").pop() ?? "";
    updateDocument(index, {
      docBase64: base64,
      docExtention: extension,
      docName: documents[index].docName || file.name.replace(/\.[^/.]+$/, ""),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Documents</p>
        <Button type="button" variant="outline" size="sm" onClick={addDocument}>
          <Plus className="h-3.5 w-3.5" />
          Add Document
        </Button>
      </div>
      {documents.length === 0 && (
        <p className="text-sm text-muted-foreground">No documents added.</p>
      )}
      {documents.map((doc, index) => (
        <div key={index} className="rounded-lg border border-border p-4 space-y-4 relative">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7 text-destructive hover:text-destructive"
            onClick={() => removeDocument(index)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pr-8">
            <EditableField
              label="Document Name"
              value={doc.docName}
              onChange={(v) => updateDocument(index, { docName: v })}
              placeholder="Passport"
            />
            <div>
              <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                File
              </Label>
              <div className="mt-1.5 flex items-center gap-2">
                <label
                  htmlFor={`doc-upload-${index}`}
                  className="flex items-center gap-1.5 text-xs border border-border rounded-md px-3 py-2 cursor-pointer hover:bg-muted text-foreground"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {doc.docBase64 ? "Replace file" : "Upload file"}
                </label>
                <input
                  id={`doc-upload-${index}`}
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileChange(index, e.target.files?.[0])}
                />
                {doc.docBase64 && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <FileText className="h-3.5 w-3.5" />
                    <Badge variant="outline" className="uppercase text-[10px]">
                      {doc.docExtention || "file"}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Add Worker — full page (not a dialog).
// ---------------------------------------------------------------------------
function AddWorkerPage({
  onCancel,
  onSave,
}: {
  onCancel: () => void;
  onSave: (worker: Worker) => void;
}) {
  const [draft, setDraft] = useState<Worker>(emptyWorker());
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleSave = () => {
    const errs = validateWorker(draft);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSave({ ...draft, id: `w${Date.now()}`, hrCode: nextHrCode(), status: "Pending" });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Button variant="ghost" size="sm" onClick={onCancel} className="mb-2 -ml-2">
          <ArrowLeft className="h-4 w-4" />
          Back to workers
        </Button>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Add Worker</h1>
        <p className="text-sm text-muted-foreground">
          HR Code is generated automatically once you save. Documents and other
          records (attendance, insurance, etc.) can be added afterwards from the
          worker's profile.
        </p>
      </div>

      <Card className="rounded-3xl border border-border bg-card shadow-sm">
        <CardContent className="p-5 sm:p-6">
          <PersonalProfessionalFields draft={draft} setDraft={setDraft} errors={errors} />

          <Separator className="my-8" />

          <PayrollFields
            payrollInfo={draft.payrollInfo}
            setPayrollInfo={(updater) =>
              setDraft((prev) => ({
                ...prev,
                payrollInfo:
                  typeof updater === "function"
                    ? (updater as (prev: PayrollInfo) => PayrollInfo)(prev.payrollInfo)
                    : updater,
              }))
            }
          />

          <div className="mt-8 flex justify-end gap-3 border-t border-border pt-6">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4" />
              Save Worker
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Edit Worker — dialog with tabs restored: Personal & Professional Info,
// Payroll, Documents. (Insurance edits happen in the view page's Insurance
// tab, as before.)
// ---------------------------------------------------------------------------
function EditWorkerDialog({
  open,
  worker,
  onClose,
  onSave,
}: {
  open: boolean;
  worker: Worker | null;
  onClose: () => void;
  onSave: (worker: Worker) => void;
}) {
  const [draft, setDraft] = useState<Worker>(emptyWorker());
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (worker) {
      setDraft({
        ...worker,
        payrollInfo: worker.payrollInfo ?? emptyWorker().payrollInfo,
      });
      setErrors({});
    }
  }, [worker]);

  if (!worker) return null;

  const handleSave = () => {
    const errs = validateWorker(draft);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSave(draft);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[95vw] sm:w-full sm:max-w-3xl h-[90vh] sm:h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border shrink-0">
          <DialogTitle>Edit Worker</DialogTitle>
          <DialogDescription>Update {worker.fullName}&apos;s profile.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="info" className="flex-1 h-0 flex flex-col px-4 sm:px-6 pt-4">
          <TabsList className="bg-secondary w-full justify-start shrink-0 overflow-x-auto">
            <TabsTrigger value="info" className="text-xs sm:text-sm">
              Personal & Professional
            </TabsTrigger>
            <TabsTrigger value="payroll" className="text-xs sm:text-sm">
              Payroll
            </TabsTrigger>
            <TabsTrigger value="documents" className="text-xs sm:text-sm">
              Documents
            </TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6">
            <PersonalProfessionalFields draft={draft} setDraft={setDraft} errors={errors} />
          </TabsContent>

          <TabsContent value="payroll" className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6">
            <PayrollFields
              payrollInfo={draft.payrollInfo}
              setPayrollInfo={(updater) =>
                setDraft((prev) => ({
                  ...prev,
                  payrollInfo:
                    typeof updater === "function"
                      ? (updater as (prev: PayrollInfo) => PayrollInfo)(prev.payrollInfo)
                      : updater,
                }))
              }
            />
          </TabsContent>

          <TabsContent value="documents" className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6">
            <DocumentsEditor
              documents={draft.documents}
              setDocuments={(updater) =>
                setDraft((prev) => ({
                  ...prev,
                  documents:
                    typeof updater === "function"
                      ? (updater as (prev: WorkerDocument[]) => WorkerDocument[])(prev.documents)
                      : updater,
                }))
              }
            />
          </TabsContent>
        </Tabs>

        <DialogFooter className="px-4 sm:px-6 py-4 border-t border-border shrink-0">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Delete confirmation dialog
// ---------------------------------------------------------------------------
function DeleteWorkerDialog({
  open,
  worker,
  onClose,
  onConfirm,
}: {
  open: boolean;
  worker: Worker | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-destructive">Delete Worker</DialogTitle>
          <DialogDescription className="space-y-2 text-foreground">
            <p>
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">
                {worker?.fullName} ({worker?.profession || "No profession"})
              </span>
              ?
            </p>
            <p>This action cannot be undone.</p>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={onConfirm}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Employee Master Record — full tabbed detail view (restored). Insurance
// tab remains editable; Incident Log tab remains add-capable, as before.
// ---------------------------------------------------------------------------
function EmployeeMasterRecord({
  worker,
  onBack,
  onEdit,
  onUpdateWorker,
}: {
  worker: Worker;
  onBack: () => void;
  onEdit: () => void;
  onUpdateWorker: (worker: Worker) => void;
}) {
  const [activeSection, setActiveSection] = useState<string>("hr");
  const derived = useMemo(() => buildDerivedRecord(worker), [worker]);
  const activeTabValue = primaryTabs.some((t) => t.id === activeSection) ? activeSection : false;

  // Payroll info: prefer whatever was saved on the worker (via Edit Worker →
  // Payroll tab); fall back to the mock/derived data if nothing was entered.
  const effectivePayrollInfo: PayrollInfo =
    worker.payrollInfo &&
    (worker.payrollInfo.basicSalary || worker.payrollInfo.payChannel || worker.payrollInfo.wpsStatus)
      ? worker.payrollInfo
      : derived.defaultPayrollInfo;

  // ---- Insurance: editable ----
  const [insuranceDraft, setInsuranceDraft] = useState<InsuranceInfo>(
    worker.insuranceInfo ?? derived.defaultInsuranceInfo,
  );
  const [insuranceSaved, setInsuranceSaved] = useState(false);

  useEffect(() => {
    setInsuranceDraft(worker.insuranceInfo ?? derived.defaultInsuranceInfo);
    setInsuranceSaved(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [derived.defaultInsuranceInfo, worker.insuranceInfo]);

  const handleInsuranceFieldChange = (field: keyof InsuranceInfo, value: string) => {
    setInsuranceDraft((prev) => ({ ...prev, [field]: value }));
    setInsuranceSaved(false);
  };

  const handleSaveInsurance = () => {
    onUpdateWorker({ ...worker, insuranceInfo: insuranceDraft });
    setInsuranceSaved(true);
  };

  // ---- Incident Log ----
  const incidents = worker.incidents ?? [];
  const [isAddIncidentOpen, setIsAddIncidentOpen] = useState(false);
  const [incidentDraft, setIncidentDraft] = useState<WorkerIncident>({
    date: "",
    type: "",
    description: "",
    status: "Open",
  });
  const [incidentError, setIncidentError] = useState("");

  const handleAddIncident = () => {
    if (!incidentDraft.date || !incidentDraft.type || !incidentDraft.description) {
      setIncidentError("Date, type, and description are required.");
      return;
    }
    onUpdateWorker({ ...worker, incidents: [{ ...incidentDraft }, ...incidents] });
    setIncidentDraft({ date: "", type: "", description: "", status: "Open" });
    setIncidentError("");
    setIsAddIncidentOpen(false);
  };

  return (
    <div className="mx-auto max-w-350 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" size="sm" onClick={onBack} className="mb-2 -ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to workers
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Employee Master Record — {worker.fullName}
          </h1>
        </div>
        <Button onClick={onEdit}>
          <Pen className="h-4 w-4" />
          Edit Worker
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Left column */}
        <div className="space-y-4">
          <Card className="rounded-3xl border border-border bg-card shadow-sm">
            <CardContent className="p-5">
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                  <User className="h-8 w-8" />
                  <span className="text-xs">Worker Photo</span>
                </div>
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-semibold text-foreground">{worker.fullName}</h2>
                <p className="text-sm text-muted-foreground">HR Code: {worker.hrCode}</p>
                <Badge
                  variant="outline"
                  className="mt-2 rounded-full border-chart-2 bg-chart-2/10 px-2.5 py-1 text-xs font-medium text-chart-2"
                >
                  <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-chart-2" />
                  {worker.status}
                </Badge>
              </div>

              <Separator className="my-4" />

              <div className="divide-y divide-border">
                <InfoRow label="Gender" value={worker.gender} />
                <InfoRow label="Profession" value={worker.profession} />
                <InfoRow label="Designation" value={worker.designation} />
                <InfoRow label="Company" value={worker.company} />
                <InfoRow label="Working Site" value={worker.workingSite} />
                <InfoRow label="Nationality" value={worker.nationality} />
                <InfoRow label="Religion" value={worker.religion} />
                <InfoRow label="Date of Birth" value={worker.dateOfBirth} />
                <InfoRow label="Age" value={worker.age} />
                <InfoRow label="First Arrival Date" value={worker.firstArrivalDate} />
                <InfoRow label="Date of Joining" value={worker.dateOfJoining} />
                <InfoRow label="Salary Type" value={worker.salaryType} />
                <InfoRow label="Availability" value={worker.availability} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <Card className="rounded-3xl border border-border bg-card shadow-sm">
          <CardContent className="p-5 sm:p-6">
            <Tabs value={activeTabValue} className="w-full">
              <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 bg-secondary p-1.5">
                {primaryTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    onClick={() => setActiveSection(tab.id)}
                    className="text-sm whitespace-nowrap"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="mt-6">
              {activeSection === "hr" && (
                <div className="space-y-8">
                  <div>
                    <SectionTitle icon={User}>Personal & HR Information</SectionTitle>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <Field label="HR Code" value={worker.hrCode} />
                      <Field label="Full Name" value={worker.fullName} />
                      <Field label="Gender" value={worker.gender} />
                      <Field label="Email" value={worker.email} />
                      <Field label="Phone Number" value={worker.phoneNumber} />
                      <Field label="Qatar Phone Number" value={worker.qatarPhoneNumber} />
                      <Field label="Home Phone Number" value={worker.homePhoneNumber} />
                      <Field label="Nationality" value={worker.nationality} />
                      <Field label="Religion" value={worker.religion} />
                      <Field label="Date of Birth" value={worker.dateOfBirth} />
                      <Field label="Age" value={worker.age} />
                      <Field label="First Arrival Date" value={worker.firstArrivalDate} />
                      <Field label="Profession" value={worker.profession} />
                      <Field label="Designation" value={worker.designation} />
                      <Field label="Company" value={worker.company} />
                      <Field label="Working Site" value={worker.workingSite} />
                      <Field label="Date of Joining" value={worker.dateOfJoining} />
                      <Field label="Salary Type" value={worker.salaryType} />
                      <Field label="Replacement For" value={worker.replacementFor} />
                      <Field label="Availability" value={worker.availability} />
                      <Field label="Current Status" value={worker.status} />
                      <Field label="ID / Visa No." value={worker.idVisaNumber} />
                      <Field label="ID / Visa Expiry" value={worker.idVisaExpiry} />
                      <Field label="Passport No." value={worker.passportNumber} />
                      <Field label="Passport Expiry" value={worker.passportExpiry} />
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <SectionTitle icon={Wallet}>Payroll Information</SectionTitle>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <Field label="Basic Salary (QAR)" value={effectivePayrollInfo.basicSalary} />
                      <Field label="Pay Channel" value={effectivePayrollInfo.payChannel} />
                      <Field label="WPS Status (MOI)" value={effectivePayrollInfo.wpsStatus} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                    <Button variant="outline">
                      <Printer className="h-4 w-4" />
                      Print Profile
                    </Button>
                  </div>
                </div>
              )}

              {activeSection === "documents" && (
                <div>
                  <SectionTitle icon={FileText}>Documents & Expiry</SectionTitle>
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <Table>
                      <TableHeader className="bg-muted/60">
                        <TableRow>
                          <TableHead>Document</TableHead>
                          <TableHead>Number</TableHead>
                          {/* <TableHead>Issue Date</TableHead> */}
                          <TableHead>Expiry Date</TableHead>
                          <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {derived.documentsData.map((doc) => (
                          <TableRow key={doc.name}>
                            <TableCell className="font-medium">{doc.name}</TableCell>
                            <TableCell className="text-muted-foreground">{doc.number}</TableCell>
                            {/* <TableCell className="text-muted-foreground">{doc.issue}</TableCell> */}
                            <TableCell className="text-muted-foreground">{doc.expiry}</TableCell>
                            <TableCell className="text-right">
                              <StatusPill status={doc.status} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {worker.documents.length > 0 && (
                    <div className="mt-6">
                      <SectionTitle icon={Upload}>Uploaded Files</SectionTitle>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {worker.documents.map((doc, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 rounded-xl border border-border p-3 text-sm"
                          >
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{doc.docName || "Untitled"}</span>
                            <Badge variant="outline" className="ml-auto uppercase text-[10px]">
                              {doc.docExtention || "file"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeSection === "leave" && (
                <div className="space-y-6">
                  <div>
                    <SectionTitle icon={Calendar}>Leave Balance</SectionTitle>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {derived.leaveBalances.map((b) => (
                        <div key={b.label} className="rounded-2xl border border-border bg-card p-4">
                          <p className="text-xs text-muted-foreground">{b.label}</p>
                          <p className="mt-1 text-lg font-semibold text-foreground">
                            {b.used}{" "}
                            <span className="text-sm font-normal text-muted-foreground">
                              / {b.total} days used
                            </span>
                          </p>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${Math.min((b.used / b.total) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle icon={Plane}>Leave History</SectionTitle>
                    <div className="overflow-x-auto rounded-2xl border border-border">
                      <Table>
                        <TableHeader className="bg-muted/60">
                          <TableRow>
                            <TableHead>Type</TableHead>
                            <TableHead>From</TableHead>
                            <TableHead>To</TableHead>
                            <TableHead>Days</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {derived.leaveHistory.map((l, i) => (
                            <TableRow key={`${l.days}-${i}`}>
                              <TableCell className="font-medium">{l.type}</TableCell>
                              <TableCell className="text-muted-foreground">{l.from}</TableCell>
                              <TableCell className="text-muted-foreground">{l.to}</TableCell>
                              <TableCell className="text-muted-foreground">{l.days}</TableCell>
                              <TableCell className="text-right">
                                <StatusPill status={l.status} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "attendance" && (
                <div className="space-y-6">
                  <SectionTitle icon={Clock}>Attendance & Timesheet</SectionTitle>
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {derived.attendanceSummary.map((s) => (
                      <SummaryStat key={s.label} {...s} />
                    ))}
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <Table>
                      <TableHeader className="bg-muted/60">
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Check In</TableHead>
                          <TableHead>Check Out</TableHead>
                          <TableHead>Hours</TableHead>
                          <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {derived.attendanceRows.map((r) => (
                          <TableRow key={r.date}>
                            <TableCell className="font-medium">{r.date}</TableCell>
                            <TableCell className="text-muted-foreground">{r.in}</TableCell>
                            <TableCell className="text-muted-foreground">{r.out}</TableCell>
                            <TableCell className="text-muted-foreground">{r.hours}</TableCell>
                            <TableCell className="text-right">
                              <StatusPill status={r.status} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}

              {activeSection === "payroll" && (
                <div className="space-y-6">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <SectionTitle icon={Wallet}>Payroll Information</SectionTitle>
                      <span className="text-xs text-muted-foreground">
                        Edit via "Edit Worker" → Payroll tab
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <Field label="Basic Salary (QAR)" value={effectivePayrollInfo.basicSalary} />
                      <Field label="Pay Channel" value={effectivePayrollInfo.payChannel} />
                      <Field label="WPS Status (MOI)" value={effectivePayrollInfo.wpsStatus} />
                    </div>
                  </div>
                  <div>
                    <SectionTitle icon={FileText}>Payslip History</SectionTitle>
                    <div className="overflow-x-auto rounded-2xl border border-border">
                      <Table>
                        <TableHeader className="bg-muted/60">
                          <TableRow>
                            <TableHead>Month</TableHead>
                            <TableHead>Basic (QAR)</TableHead>
                            <TableHead>Allowances</TableHead>
                            <TableHead>Deductions</TableHead>
                            <TableHead>Net Pay</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {derived.payslips.map((p) => (
                            <TableRow key={p.month}>
                              <TableCell className="font-medium">{p.month}</TableCell>
                              <TableCell className="text-muted-foreground">{p.basic}</TableCell>
                              <TableCell className="text-muted-foreground">{p.allowances}</TableCell>
                              <TableCell className="text-muted-foreground">{p.deductions}</TableCell>
                              <TableCell className="font-medium">{p.net}</TableCell>
                              <TableCell className="text-right">
                                <StatusPill status={p.status} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="outline">
                      <Download className="h-4 w-4" />
                      Download Payslips
                    </Button>
                  </div>
                </div>
              )}

              {activeSection === "insurance" && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <SectionTitle icon={ShieldCheck}>Insurance & Health Card</SectionTitle>
                    {insuranceSaved && (
                      <span className="text-xs font-medium text-chart-4">Saved</span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <EditableField
                      label="Insurance Provider"
                      value={insuranceDraft.provider}
                      onChange={(v) => handleInsuranceFieldChange("provider", v)}
                    />
                    <EditableField
                      label="Policy No."
                      value={insuranceDraft.policyNo}
                      onChange={(v) => handleInsuranceFieldChange("policyNo", v)}
                    />
                    <EditableField
                      label="Health Card No."
                      value={insuranceDraft.healthCardNo}
                      onChange={(v) => handleInsuranceFieldChange("healthCardNo", v)}
                    />
                    <EditableField
                      label="Coverage"
                      value={insuranceDraft.coverage}
                      onChange={(v) => handleInsuranceFieldChange("coverage", v)}
                    />
                    <EditableField
                      label="Expiry Date"
                      value={insuranceDraft.expiry}
                      onChange={(v) => handleInsuranceFieldChange("expiry", v)}
                      placeholder="31-Dec-2026"
                    />
                    <Field label="Insurance No." value={worker.insuranceNumber} />
                  </div>
                  <div className="mt-5 flex justify-end">
                    <Button onClick={handleSaveInsurance}>
                      <Save className="h-4 w-4" />
                      Save Insurance Info
                    </Button>
                  </div>
                </div>
              )}

              {activeSection === "assets" && (
                <div>
                  <SectionTitle icon={Package}>Asset Assignment</SectionTitle>
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <Table>
                      <TableHeader className="bg-muted/60">
                        <TableRow>
                          <TableHead>Asset</TableHead>
                          <TableHead>Serial No.</TableHead>
                          <TableHead>Issued</TableHead>
                          <TableHead>Condition</TableHead>
                          <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {derived.assetsData.map((a) => (
                          <TableRow key={a.serial}>
                            <TableCell className="font-medium">{a.asset}</TableCell>
                            <TableCell className="text-muted-foreground">{a.serial}</TableCell>
                            <TableCell className="text-muted-foreground">{a.issued}</TableCell>
                            <TableCell className="text-muted-foreground">{a.condition}</TableCell>
                            <TableCell className="text-right">
                              <StatusPill status={a.status} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}

              {activeSection === "accommodation" && (
                <div>
                  <SectionTitle icon={Home}>Accommodation</SectionTitle>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Camp Name" value={derived.accommodationInfo.campName} />
                    <Field label="Room No." value={derived.accommodationInfo.roomNo} />
                    <Field label="Bed No." value={derived.accommodationInfo.bedNo} />
                    <Field label="Check-in Date" value={derived.accommodationInfo.checkIn} />
                    <Field label="Camp Boss" value={derived.accommodationInfo.campBoss} />
                  </div>
                </div>
              )}

              {activeSection === "transportation" && (
                <div>
                  <SectionTitle icon={Bus}>Transportation</SectionTitle>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Route" value={derived.transportationInfo.route} className="sm:col-span-2" />
                    <Field label="Vehicle No." value={derived.transportationInfo.vehicleNo} />
                    <Field label="Driver" value={derived.transportationInfo.driver} />
                    <Field label="Pickup Point" value={derived.transportationInfo.pickupPoint} />
                    <Field label="Shift Timing" value={derived.transportationInfo.shiftTiming} />
                  </div>
                </div>
              )}

              {activeSection === "incident" && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <SectionTitle icon={AlertTriangle}>Incident Log</SectionTitle>
                    <Button size="sm" onClick={() => setIsAddIncidentOpen(true)}>
                      <Plus className="h-3.5 w-3.5" />
                      Log Incident
                    </Button>
                  </div>
                  {incidents.length ? (
                    <div className="overflow-x-auto rounded-2xl border border-border">
                      <Table>
                        <TableHeader className="bg-muted/60">
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {incidents.map((inc, i) => (
                            <TableRow key={`${inc.date}-${i}`}>
                              <TableCell className="font-medium">{inc.date}</TableCell>
                              <TableCell className="text-muted-foreground">{inc.type}</TableCell>
                              <TableCell className="text-muted-foreground">{inc.description}</TableCell>
                              <TableCell className="text-right">
                                <StatusPill status={inc.status} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No incidents recorded.</p>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Incident dialog */}
      <Dialog
        open={isAddIncidentOpen}
        onOpenChange={(next) => {
          if (!next) {
            setIsAddIncidentOpen(false);
            setIncidentError("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Log Incident</DialogTitle>
            <DialogDescription>Record a new incident for {worker.fullName}.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Date
              </Label>
              <Input
                type="date"
                className="mt-1.5"
                value={incidentDraft.date}
                onChange={(e) => setIncidentDraft((prev) => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div>
              <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Type
              </Label>
              <Input
                className="mt-1.5"
                placeholder="Minor Injury, Traffic Violation, etc."
                value={incidentDraft.type}
                onChange={(e) => setIncidentDraft((prev) => ({ ...prev, type: e.target.value }))}
              />
            </div>
            <div>
              <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Description
              </Label>
              <Input
                className="mt-1.5"
                placeholder="What happened?"
                value={incidentDraft.description}
                onChange={(e) =>
                  setIncidentDraft((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </div>
            <div>
              <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Status
              </Label>
              <Select
                value={incidentDraft.status}
                onValueChange={(v) => setIncidentDraft((prev) => ({ ...prev, status: v }))}
              >
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {incidentError && <p className="text-sm text-destructive">{incidentError}</p>}
          </div>
          <DialogFooter className="mt-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsAddIncidentOpen(false);
                setIncidentError("");
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAddIncident}>Log Incident</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Worker list (table) page
// ---------------------------------------------------------------------------
function WorkerListPage({
  workers,
  onView,
  onAdd,
  onEdit,
  onDelete,
}: {
  workers: Worker[];
  onView: (worker: Worker) => void;
  onAdd: () => void;
  onEdit: (worker: Worker) => void;
  onDelete: (worker: Worker) => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredWorkers = useMemo(
    () =>
      workers.filter((item) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          item.fullName.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query) ||
          item.phoneNumber.toLowerCase().includes(query) ||
          item.profession.toLowerCase().includes(query) ||
          item.designation.toLowerCase().includes(query) ||
          item.workingSite.toLowerCase().includes(query) ||
          item.hrCode.toLowerCase().includes(query);
        const matchesStatus = statusFilter === "all" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [workers, searchTerm, statusFilter],
  );

  const summary = useMemo(
    () => ({
      total: workers.length,
      approved: workers.filter((w) => w.status === "Approved").length,
      pending: workers.filter((w) => w.status === "Pending").length,
      rejected: workers.filter((w) => w.status === "Rejected").length,
    }),
    [workers],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Workers</p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{summary.total}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Approved</p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{summary.approved}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Pending</p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{summary.pending}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Rejected</p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{summary.rejected}</p>
        </div>
      </div>

      <Card className="rounded-4xl border border-border bg-card shadow-sm">
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <CardTitle className="text-2xl font-semibold tracking-tight">Worker profiles</CardTitle>
              <CardDescription>Browse, inspect, and manage your worker pipeline.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={onAdd}>
                <Plus />
                Add Worker
              </Button>
              <Button variant="outline">
                <Download />
                Export data
              </Button>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredWorkers.length} of {workers.length} workers shown
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-1">
          <div className="grid gap-3 lg:grid-cols-[1.7fr_220px]">
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, HR code, email, phone, profession..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-background">
            <Table className="min-w-250">
              <TableHeader className="bg-muted/60">
                <TableRow>
                  <TableHead>HR Code</TableHead>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Profession</TableHead>
                  <TableHead>Nationality</TableHead>
                  <TableHead>Joining Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="sticky right-0 bg-muted/60 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWorkers.map((item) => (
                  <TableRow
                    key={item.id}
                    className="cursor-pointer hover:bg-muted"
                    onClick={() => onView(item)}
                  >
                    <TableCell className="font-medium">{item.hrCode}</TableCell>
                    <TableCell>{item.fullName}</TableCell>
                    <TableCell className="text-muted-foreground">{item.email}</TableCell>
                    <TableCell className="text-muted-foreground">{item.phoneNumber}</TableCell>
                    <TableCell>{item.profession}</TableCell>
                    <TableCell className="text-muted-foreground">{item.nationality}</TableCell>
                    <TableCell className="text-muted-foreground">{item.dateOfJoining}</TableCell>
                    <TableCell>
                      <StatusPill status={item.status} />
                    </TableCell>
                    <TableCell className="sticky right-0 bg-background" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => onView(item)}
                        >
                          <Eye />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => onEdit(item)}
                        >
                          <Pen />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => onDelete(item)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredWorkers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="py-10 text-center text-sm text-muted-foreground">
                      No workers match your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Root page
// ---------------------------------------------------------------------------

type ViewMode = "list" | "detail" | "add";

export default function WorkerManagementPage() {
  const [workers, setWorkers] = useState<Worker[]>(initialWorkers);
  const [view, setView] = useState<ViewMode>("list");
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [workerForEdit, setWorkerForEdit] = useState<Worker | null>(null);
  const [workerForDelete, setWorkerForDelete] = useState<Worker | null>(null);

  const handleView = (worker: Worker) => {
    setSelectedWorker(worker);
    setView("detail");
  };

  const handleBackToList = () => {
    setView("list");
    setSelectedWorker(null);
  };

  const handleAdd = () => setView("add");

  const handleWorkerCreated = (worker: Worker) => {
    setWorkers((prev) => [worker, ...prev]);
    setView("list");
  };

  const handleEdit = (worker: Worker) => {
    setWorkerForEdit(worker);
    setIsEditOpen(true);
  };

  const handleSaveEdit = (updated: Worker) => {
    setWorkers((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
    if (selectedWorker?.id === updated.id) setSelectedWorker(updated);
    setIsEditOpen(false);
    setWorkerForEdit(null);
  };

  const handleUpdateWorker = (updated: Worker) => {
    setWorkers((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
    setSelectedWorker(updated);
  };

  const handleDelete = (worker: Worker) => {
    setWorkerForDelete(worker);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (workerForDelete) {
      setWorkers((prev) => prev.filter((w) => w.id !== workerForDelete.id));
      if (selectedWorker?.id === workerForDelete.id) handleBackToList();
    }
    setIsDeleteOpen(false);
    setWorkerForDelete(null);
  };

  return (
    <div className="bg-background text-foreground p-6">
      {view === "list" && (
        <div className="mx-auto max-w-350 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Workforce
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              Worker Management
            </h1>
          </div>
          <WorkerListPage
            workers={workers}
            onView={handleView}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      )}

      {view === "add" && <AddWorkerPage onCancel={handleBackToList} onSave={handleWorkerCreated} />}

      {view === "detail" && selectedWorker && (
        <EmployeeMasterRecord
          worker={selectedWorker}
          onBack={handleBackToList}
          onEdit={() => handleEdit(selectedWorker)}
          onUpdateWorker={handleUpdateWorker}
        />
      )}

      <EditWorkerDialog
        open={isEditOpen}
        worker={workerForEdit}
        onClose={() => {
          setIsEditOpen(false);
          setWorkerForEdit(null);
        }}
        onSave={handleSaveEdit}
      />
      <DeleteWorkerDialog
        open={isDeleteOpen}
        worker={workerForDelete}
        onClose={() => {
          setIsDeleteOpen(false);
          setWorkerForDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}