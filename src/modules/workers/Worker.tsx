import { zodResolver } from "@hookform/resolvers/zod";
import type { LucideIcon } from "lucide-react";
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
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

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
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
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


type StatusType =
	| "Valid"
	| "Expiring Soon"
	| "Expired"
	| "Assigned"
	| "Approved"
	| "Pending"
	| "Rejected"
	| "Paid"
	| "Present"
	| "Absent"
	| "Late"
	| "Closed"
	| "Open"
	| "Under Review";

interface VisaRecord {
	contry: string;
	duration: string;
	issueDate: string;
	expiryDate: string;
	image?: string;
}

interface DocumentUpload {
	docName: string;
	docBase64: string;
	docExtention: string;
}

interface PersonalInfo {
	firstName: string;
	lastName: string;
	photo?: string;
	email: string;
	phoneNumber: string;
	residentialAddress: string;
	state: string;
	nationality: string;
	passPortNumber?: string;
}

interface ProfessionalInfo {
	jobTitle: string;
	company: string;
	experience: string;
	skills: string[];
	specialization: string[];
	availability: string;
	status: string;
	cv?: string;
}

interface VisaInfo {
	passportNumber?: string;
	visa: VisaRecord[];
}

interface InsuranceInfo {
	provider: string;
	policyNo: string;
	healthCardNo: string;
	coverage: string;
	expiry: string;
}

interface IncidentRecord {
	date: string;
	type: string;
	description: string;
	status: StatusType;
}

interface WorkDataType {
	id: string;
	personalInfo: PersonalInfo;
	professionalInfo: ProfessionalInfo;
	visaInfo: VisaInfo;
	documents: DocumentUpload[];
	insuranceInfo?: InsuranceInfo;
	incidents?: IncidentRecord[];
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
	status: StatusType;
}

interface Payslip {
	month: string;
	basic: string;
	allowances: string;
	deductions: string;
	net: string;
	status: StatusType;
}

interface AssetRecord {
	asset: string;
	serial: string;
	issued: string;
	condition: string;
	status: StatusType;
}

interface LeaveBalance {
	label: string;
	used: number;
	total: number;
}

interface LeaveHistoryRecord {
	type: string;
	from: string;
	to: string;
	days: number;
	status: StatusType;
}

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------
const indianStates = [
	"Andhra Pradesh",
	"Arunachal Pradesh",
	"Assam",
	"Bihar",
	"Chhattisgarh",
	"Goa",
	"Gujarat",
	"Haryana",
	"Himachal Pradesh",
	"Jharkhand",
	"Karnataka",
	"Kerala",
	"Madhya Pradesh",
	"Maharashtra",
	"Manipur",
	"Meghalaya",
	"Mizoram",
	"Nagaland",
	"Odisha",
	"Punjab",
	"Rajasthan",
	"Sikkim",
	"Tamil Nadu",
	"Telangana",
	"Tripura",
	"Uttar Pradesh",
	"Uttarakhand",
	"West Bengal",
	"Delhi",
	"Jammu and Kashmir",
	"Ladakh",
	"Chandigarh",
];

const initialWorkers: WorkDataType[] = [
	{
		id: "3631",
		personalInfo: {
			firstName: "Bhim",
			lastName: "Pariyar",
			email: "bhim.pariyar@example.com",
			phoneNumber: "9810549590",
			residentialAddress: "Belbari Morang, Nepal",
			state: "Gujarat",
			nationality: "Nepal",
			passPortNumber: "10649877",
		},
		professionalInfo: {
			jobTitle: "Light Driver",
			company: "Hosp. & Medical",
			experience: "5 Years",
			skills: ["Driving", "Route Planning", "Vehicle Maintenance"],
			specialization: ["Light Vehicles"],
			availability: "On Notice",
			status: "Approved",
			cv: "/mock/cv/3631.pdf",
		},
		visaInfo: {
			passportNumber: "10649877",
			visa: [
				{
					contry: "Qatar",
					duration: "2 Years",
					issueDate: "2024-06-10",
					expiryDate: "2026-06-09",
				},
			],
		},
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
		id: "3899",
		personalInfo: {
			firstName: "Ramesh",
			lastName: "Thapa",
			email: "ramesh.thapa@example.com",
			phoneNumber: "9812345678",
			residentialAddress: "Biratnagar, Nepal",
			state: "Maharashtra",
			nationality: "Nepal",
			passPortNumber: "20112233",
		},
		professionalInfo: {
			jobTitle: "Heavy Driver",
			company: "Logistics Division",
			experience: "8 Years",
			skills: ["Heavy Vehicles", "Cargo Handling"],
			specialization: ["Long Haul"],
			availability: "Available",
			status: "Pending",
		},
		visaInfo: { passportNumber: "20112233", visa: [] },
		documents: [],
		incidents: [],
	},
	{
		id: "4021",
		personalInfo: {
			firstName: "Sunil",
			lastName: "Rai",
			email: "sunil.rai@example.com",
			phoneNumber: "9898989898",
			residentialAddress: "Kathmandu, Nepal",
			state: "Delhi",
			nationality: "Nepal",
		},
		professionalInfo: {
			jobTitle: "Electrician",
			company: "Facilities Maintenance",
			experience: "3 Years",
			skills: ["Wiring", "Panel Repair"],
			specialization: ["Industrial"],
			availability: "Not Available",
			status: "Rejected",
		},
		visaInfo: { visa: [] },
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

function buildDerivedRecord(worker: WorkDataType) {
	const seed = worker.id
		.split("")
		.reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

	const documentsData = [
		{
			name: "Passport",
			number: worker.personalInfo.passPortNumber || "—",
			issue: "24-Nov-2022",
			expiry: "23-Nov-2027",
			status: "Valid" as StatusType,
		},
		{
			name: "Work Visa",
			number: worker.visaInfo.visa[0]
				? `${worker.visaInfo.visa[0].contry.slice(0, 2).toUpperCase()}-${worker.id}`
				: "—",
			issue: worker.visaInfo.visa[0]?.issueDate || "—",
			expiry: worker.visaInfo.visa[0]?.expiryDate || "—",
			status: (seed % 3 === 0 ? "Expiring Soon" : "Valid") as StatusType,
		},
		{
			name: "Employment Contract",
			number: `EC-${worker.id}`,
			issue: "10-Jun-2024",
			expiry: "09-Jun-2027",
			status: "Valid" as StatusType,
		},
	];

	const leaveBalances: LeaveBalance[] = [
		{ label: "Annual Leave", used: seed % 60, total: 90 },
		{ label: "Sick Leave", used: seed % 10, total: 15 },
		{ label: "Emergency Leave", used: seed % 4, total: 5 },
	];

	const leaveHistory: LeaveHistoryRecord[] = [
		{
			type: "Vacation",
			from: "12-Mar-2026",
			to: "10-Jun-2026",
			days: 75,
			status:
				worker.professionalInfo.status === "Approved" ? "Approved" : "Pending",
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
		{
			label: "Days Present",
			value: String(20 + (seed % 8)),
			icon: CheckCircle2,
		},
		{ label: "Days Absent", value: String(seed % 3), icon: XCircle },
		{ label: "Overtime (hrs)", value: (seed % 25).toFixed(1), icon: Clock },
		{ label: "Late Marks", value: String(seed % 4), icon: AlertTriangle },
	];

	const attendanceRows: AttendanceRow[] = [
		{
			date: "10-Feb-2026",
			in: "06:58",
			out: "18:10",
			hours: "11.2",
			status: "Present",
		},
		{
			date: "09-Feb-2026",
			in: "07:02",
			out: "18:05",
			hours: "11.0",
			status: "Present",
		},
		{
			date: "08-Feb-2026",
			in: "—",
			out: "—",
			hours: "0.0",
			status: seed % 2 === 0 ? "Absent" : "Present",
		},
		{
			date: "07-Feb-2026",
			in: "07:15",
			out: "18:00",
			hours: "10.8",
			status: "Late",
		},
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

	const assetsData: AssetRecord[] = [
		{
			asset: "Mobile Phone",
			serial: `MB-${worker.id}`,
			issued: "12-Jun-2024",
			condition: "Good",
			status: "Assigned",
		},
		{
			asset: "Site ID Card",
			serial: `ID-${worker.id}`,
			issued: "12-Jun-2024",
			condition: "Good",
			status: "Assigned",
		},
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
			policyNo: `QHI-${worker.id}-2026`,
			healthCardNo: `HC-${worker.id}`,
			coverage: "Standard – Inpatient & Outpatient",
			expiry: "31-Dec-2026",
		} as InsuranceInfo,
		accommodationInfo: {
			campName: "Camp 4 – Industrial Area",
			roomNo: `R-${100 + (seed % 40)}`,
			bedNo: `B-${1 + (seed % 6)}`,
			checkIn: "12-Jun-2024",
			campBoss: "Dhan Prasad",
		},
		transportationInfo: {
			route: "Camp 4 → Work Site",
			vehicleNo: `QA-${44000 + seed}`,
			driver: "Ramesh Thapa",
			pickupPoint: "Camp 4 Main Gate",
			shiftTiming: "06:30 AM / 06:30 PM",
		},
		payrollInfo: {
			basicSalary: "1,000.00 QAR",
			payChannel: "CBQ PayCard",
			wpsStatus: "Enrolled · Jan 2026",
		},
	};
}

// ---------------------------------------------------------------------------
// Small presentational helpers reused by the detail view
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
	value: string;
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
}: {
	label: string;
	value: string;
	onChange: (value: string) => void;
	className?: string;
	placeholder?: string;
}) => (
	<div className={className}>
		<Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
			{label}
		</Label>
		<Input
			value={value}
			placeholder={placeholder}
			onChange={(e) => onChange(e.target.value)}
			className="mt-1.5 text-sm font-medium text-foreground"
		/>
	</div>
);

const SummaryStat = ({ label, value, icon: Icon }: AttendanceSummaryItem) => (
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

const InfoRow = ({ label, value }: { label: string; value: string }) => (
	<div className="flex items-center justify-between py-2 text-sm">
		<span className="text-muted-foreground">{label}</span>
		<span className="font-medium text-foreground">{value || "—"}</span>
	</div>
);

type SectionId =
	| "hr"
	| "documents"
	| "attendance"
	| "leave"
	| "payroll"
	| "insurance"
	| "assets"
	| "accommodation"
	| "transportation"
	| "incident";

const primaryTabs: { id: SectionId; label: string }[] = [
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

// ---------------------------------------------------------------------------
// Employee Master Record (detail view for a single worker — mostly
// read-only, except Insurance, which is editable, and the Incident Log,
// where HR can log new incidents)
// ---------------------------------------------------------------------------
function EmployeeMasterRecord({
	worker,
	onBack,
	onEdit,
	onUpdateWorker,
}: {
	worker: WorkDataType;
	onBack: () => void;
	onEdit: () => void;
	onUpdateWorker: (worker: WorkDataType) => void;
}) {
	const [activeSection, setActiveSection] = useState<SectionId>("hr");
	const derived = useMemo(() => buildDerivedRecord(worker), [worker]);
	const activeTabValue = primaryTabs.some((t) => t.id === activeSection)
		? activeSection
		: false;

	const fullName = `${worker.personalInfo.firstName} ${worker.personalInfo.lastName}`;

	// ---- Insurance: editable, seeded from mock defaults if not yet set ----
	const [insuranceDraft, setInsuranceDraft] = useState<InsuranceInfo>(
		worker.insuranceInfo ?? derived.defaultInsuranceInfo,
	);
	const [insuranceSaved, setInsuranceSaved] = useState(false);

	useEffect(() => {
		setInsuranceDraft(worker.insuranceInfo ?? derived.defaultInsuranceInfo);
		setInsuranceSaved(false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [derived.defaultInsuranceInfo,worker.insuranceInfo]);

	const handleInsuranceFieldChange = (
		field: keyof InsuranceInfo,
		value: string,
	) => {
		setInsuranceDraft((prev) => ({ ...prev, [field]: value }));
		setInsuranceSaved(false);
	};

	const handleSaveInsurance = () => {
		onUpdateWorker({ ...worker, insuranceInfo: insuranceDraft });
		setInsuranceSaved(true);
	};

	// ---- Incident Log: HR can add new incidents ----
	const incidents = worker.incidents ?? [];
	const [isAddIncidentOpen, setIsAddIncidentOpen] = useState(false);
	const [incidentDraft, setIncidentDraft] = useState({
		date: "",
		type: "",
		description: "",
		status: "Open" as StatusType,
	});
	const [incidentError, setIncidentError] = useState("");

	const handleAddIncident = () => {
		if (!incidentDraft.date || !incidentDraft.type || !incidentDraft.description) {
			setIncidentError("Date, type, and description are required.");
			return;
		}
		const newIncident: IncidentRecord = { ...incidentDraft };
		onUpdateWorker({ ...worker, incidents: [newIncident, ...incidents] });
		setIncidentDraft({ date: "", type: "", description: "", status: "Open" });
		setIncidentError("");
		setIsAddIncidentOpen(false);
	};

	return (
		<div className="mx-auto max-w-350 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<Button
						variant="ghost"
						size="sm"
						onClick={onBack}
						className="mb-2 -ml-2"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to workers
					</Button>
					<h1 className="text-2xl font-semibold tracking-tight text-foreground">
						Employee Master Record — {fullName}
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
									<span className="text-xs">Employee Photo</span>
								</div>
							</div>

							<div className="mt-4">
								<h2 className="text-lg font-semibold text-foreground">
									{fullName}
								</h2>
								<p className="text-sm text-muted-foreground">
									Worker No: {worker.id}
								</p>
								<Badge
									variant="outline"
									className="mt-2 rounded-full border-chart-2 bg-chart-2/10 px-2.5 py-1 text-xs font-medium text-chart-2"
								>
									<span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-chart-2" />
									{worker.professionalInfo.status}
								</Badge>
							</div>

							<Separator className="my-4" />

							<div className="divide-y divide-border">
								<InfoRow
									label="Job Title"
									value={worker.professionalInfo.jobTitle}
								/>
								<InfoRow
									label="Company"
									value={worker.professionalInfo.company}
								/>
								<InfoRow
									label="Nationality"
									value={worker.personalInfo.nationality}
								/>
								<InfoRow
									label="PP No."
									value={worker.personalInfo.passPortNumber || "—"}
								/>
								<InfoRow label="State" value={worker.personalInfo.state} />
								<InfoRow
									label="Availability"
									value={worker.professionalInfo.availability}
								/>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Right column */}
				<Card className="rounded-3xl border border-border bg-card shadow-sm">
					<CardContent className="p-5 sm:p-6">
						<Tabs value={activeTabValue as string} className="w-full">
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
										<SectionTitle icon={User}>
											HR & Personal Information
										</SectionTitle>
										<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
											<Field label="Full Name" value={fullName} />
											<Field label="Email" value={worker.personalInfo.email} />
											<Field
												label="Phone Number"
												value={worker.personalInfo.phoneNumber}
											/>
											<Field
												label="Nationality"
												value={worker.personalInfo.nationality}
											/>
											<Field label="State" value={worker.personalInfo.state} />
											<Field
												label="Passport Number"
												value={worker.personalInfo.passPortNumber || "—"}
											/>
											<Field
												label="Residential Address"
												value={worker.personalInfo.residentialAddress}
												className="sm:col-span-2"
											/>
											<Field
												label="Designation"
												value={worker.professionalInfo.jobTitle}
											/>
											<Field
												label="Company"
												value={worker.professionalInfo.company}
											/>
											<Field
												label="Experience"
												value={worker.professionalInfo.experience}
											/>
											<Field
												label="Availability"
												value={worker.professionalInfo.availability}
											/>
											<Field
												label="Current Status"
												value={worker.professionalInfo.status}
											/>
										</div>
									</div>

									<Separator />

									<div>
										<SectionTitle icon={Wallet}>
											Payroll Information
										</SectionTitle>
										<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
											<Field
												label="Basic Salary (QAR)"
												value={derived.payrollInfo.basicSalary}
											/>
											<Field
												label="Pay Channel"
												value={derived.payrollInfo.payChannel}
											/>
											<Field
												label="WPS Status (MOI)"
												value={derived.payrollInfo.wpsStatus}
											/>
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
									<SectionTitle icon={FileText}>
										Documents & Expiry
									</SectionTitle>
									<div className="overflow-x-auto rounded-2xl border border-border">
										<Table>
											<TableHeader className="bg-muted/60">
												<TableRow>
													<TableHead>Document</TableHead>
													<TableHead>Number</TableHead>
													<TableHead>Issue Date</TableHead>
													<TableHead>Expiry Date</TableHead>
													<TableHead className="text-right">Status</TableHead>
												</TableRow>
											</TableHeader>
											<TableBody>
												{derived.documentsData.map((doc) => (
													<TableRow key={doc.name}>
														<TableCell className="font-medium">
															{doc.name}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{doc.number}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{doc.issue}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{doc.expiry}
														</TableCell>
														<TableCell className="text-right">
															<StatusPill status={doc.status} />
														</TableCell>
													</TableRow>
												))}
											</TableBody>
										</Table>
									</div>
								</div>
							)}

							{activeSection === "leave" && (
								<div className="space-y-6">
									<div>
										<SectionTitle icon={Calendar}>Leave Balance</SectionTitle>
										<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
											{derived.leaveBalances.map((b) => (
												<div
													key={b.label}
													className="rounded-2xl border border-border bg-card p-4"
												>
													<p className="text-xs text-muted-foreground">
														{b.label}
													</p>
													<p className="mt-1 text-lg font-semibold text-foreground">
														{b.used}{" "}
														<span className="text-sm font-normal text-muted-foreground">
															/ {b.total} days used
														</span>
													</p>
													<div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
														<div
															className="h-full rounded-full bg-primary"
															style={{
																width: `${Math.min((b.used / b.total) * 100, 100)}%`,
															}}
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
														// biome-ignore lint/suspicious/noArrayIndexKey: static mock rows
														<TableRow key={`${l.days}-${i}`}>
															<TableCell className="font-medium">
																{l.type}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{l.from}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{l.to}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{l.days}
															</TableCell>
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
									<SectionTitle icon={Clock}>
										Attendance & Timesheet
									</SectionTitle>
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
														<TableCell className="font-medium">
															{r.date}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{r.in}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{r.out}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{r.hours}
														</TableCell>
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
										<SectionTitle icon={Wallet}>
											Payroll Information
										</SectionTitle>
										<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
											<Field
												label="Basic Salary (QAR)"
												value={derived.payrollInfo.basicSalary}
											/>
											<Field
												label="Pay Channel"
												value={derived.payrollInfo.payChannel}
											/>
											<Field
												label="WPS Status (MOI)"
												value={derived.payrollInfo.wpsStatus}
											/>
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
															<TableCell className="font-medium">
																{p.month}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{p.basic}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{p.allowances}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{p.deductions}
															</TableCell>
															<TableCell className="font-medium">
																{p.net}
															</TableCell>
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
										<SectionTitle icon={ShieldCheck}>
											Insurance & Health Card
										</SectionTitle>
										{insuranceSaved && (
											<span className="text-xs font-medium text-chart-4">
												Saved
											</span>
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
											onChange={(v) =>
												handleInsuranceFieldChange("healthCardNo", v)
											}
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
														<TableCell className="font-medium">
															{a.asset}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{a.serial}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{a.issued}
														</TableCell>
														<TableCell className="text-muted-foreground">
															{a.condition}
														</TableCell>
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
										<Field
											label="Camp Name"
											value={derived.accommodationInfo.campName}
										/>
										<Field
											label="Room No."
											value={derived.accommodationInfo.roomNo}
										/>
										<Field
											label="Bed No."
											value={derived.accommodationInfo.bedNo}
										/>
										<Field
											label="Check-in Date"
											value={derived.accommodationInfo.checkIn}
										/>
										<Field
											label="Camp Boss"
											value={derived.accommodationInfo.campBoss}
										/>
									</div>
								</div>
							)}

							{activeSection === "transportation" && (
								<div>
									<SectionTitle icon={Bus}>Transportation</SectionTitle>
									<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
										<Field
											label="Route"
											value={derived.transportationInfo.route}
											className="sm:col-span-2"
										/>
										<Field
											label="Vehicle No."
											value={derived.transportationInfo.vehicleNo}
										/>
										<Field
											label="Driver"
											value={derived.transportationInfo.driver}
										/>
										<Field
											label="Pickup Point"
											value={derived.transportationInfo.pickupPoint}
										/>
										<Field
											label="Shift Timing"
											value={derived.transportationInfo.shiftTiming}
										/>
									</div>
								</div>
							)}

							{activeSection === "incident" && (
								<div>
									<div className="mb-4 flex flex-wrap items-center justify-between gap-2">
										<SectionTitle icon={AlertTriangle}>
											Incident Log
										</SectionTitle>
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
														// biome-ignore lint/suspicious/noArrayIndexKey: static mock rows
														<TableRow key={`${inc.date}-${i}`}>
															<TableCell className="font-medium">
																{inc.date}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{inc.type}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{inc.description}
															</TableCell>
															<TableCell className="text-right">
																<StatusPill status={inc.status} />
															</TableCell>
														</TableRow>
													))}
												</TableBody>
											</Table>
										</div>
									) : (
										<p className="text-sm text-muted-foreground">
											No incidents recorded.
										</p>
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
						<DialogDescription>
							Record a new incident for {fullName}.
						</DialogDescription>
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
								onChange={(e) =>
									setIncidentDraft((prev) => ({ ...prev, date: e.target.value }))
								}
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
								onChange={(e) =>
									setIncidentDraft((prev) => ({ ...prev, type: e.target.value }))
								}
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
									setIncidentDraft((prev) => ({
										...prev,
										description: e.target.value,
									}))
								}
							/>
						</div>
						<div>
							<Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
								Status
							</Label>
							<Select
								value={incidentDraft.status}
								onValueChange={(v) =>
									setIncidentDraft((prev) => ({
										...prev,
										status: v as StatusType,
									}))
								}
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
						{incidentError && (
							<p className="text-sm text-destructive">{incidentError}</p>
						)}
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
// Add Worker dialog — captures personal info only, then hands off to the
// full Edit Worker form to fill in the rest.
// ---------------------------------------------------------------------------
const addWorkerSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	email: z.string().email("Enter a valid email address"),
	phoneNumber: z
		.string()
		.regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),
	panNumber: z
		.string()
		.regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Enter a valid PAN number"),
	aadharCardNumber: z
		.string()
		.regex(/^\d{12}$/, "Aadhar number must be 12 digits"),
	residentialAddress: z.string().min(5, "Address is required"),
	state: z.string().min(1, "State is required"),
	nationality: z.string().min(1, "Nationality is required"),
	passportNumber: z.string().optional().or(z.literal("")),
});
type AddWorkerFormValues = z.infer<typeof addWorkerSchema>;

function AddWorkerDialog({
	open,
	onClose,
	onCreated,
}: {
	open: boolean;
	onClose: () => void;
	onCreated: (worker: WorkDataType) => void;
}) {
	const form = useForm<AddWorkerFormValues>({
		resolver: zodResolver(addWorkerSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			phoneNumber: "",
			panNumber: "",
			aadharCardNumber: "",
			residentialAddress: "",
			state: "",
			nationality: "",
			passportNumber: "",
		},
	});

	const onSubmit = (values: AddWorkerFormValues) => {
		const newWorker: WorkDataType = {
			id: String(Date.now()).slice(-6),
			personalInfo: {
				firstName: values.firstName,
				lastName: values.lastName,
				email: values.email,
				phoneNumber: values.phoneNumber,
				residentialAddress: values.residentialAddress,
				state: values.state,
				nationality: values.nationality,
				passPortNumber: values.passportNumber,
			},
			professionalInfo: {
				jobTitle: "",
				company: "",
				experience: "",
				skills: [],
				specialization: [],
				availability: "Available",
				status: "Pending",
			},
			visaInfo: { passportNumber: values.passportNumber, visa: [] },
			documents: [],
			incidents: [],
		};
		form.reset();
		onCreated(newWorker);
	};

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				if (!next) {
					form.reset();
					onClose();
				}
			}}
		>
			<DialogContent className="sm:max-w-150 max-h-[85vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Add Worker</DialogTitle>
					<DialogDescription>
						Enter the worker&apos;s personal details. You&apos;ll fill in
						professional, VISA, and document info next.
					</DialogDescription>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"
					>
						<FormField
							control={form.control}
							name="firstName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>First Name</FormLabel>
									<FormControl>
										<Input placeholder="John" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Last Name</FormLabel>
									<FormControl>
										<Input placeholder="Doe" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input
											type="email"
											placeholder="john.doe@example.com"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="phoneNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Phone Number</FormLabel>
									<FormControl>
										<Input placeholder="9876543210" maxLength={10} {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="panNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel>PAN Number</FormLabel>
									<FormControl>
										<Input
											placeholder="ABCDE1234F"
											maxLength={10}
											className="uppercase"
											{...field}
											onChange={(e) =>
												field.onChange(e.target.value.toUpperCase())
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="aadharCardNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Aadhar Card Number</FormLabel>
									<FormControl>
										<Input
											placeholder="123456789012"
											maxLength={12}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="state"
							render={({ field }) => (
								<FormItem>
									<FormLabel>State</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="Select a state" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											{indianStates.map((state) => (
												<SelectItem key={state} value={state}>
													{state}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="nationality"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nationality</FormLabel>
									<FormControl>
										<Input placeholder="Indian" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="passportNumber"
							render={({ field }) => (
								<FormItem className="sm:col-span-2">
									<FormLabel>
										Passport Number{" "}
										<span className="text-muted-foreground text-xs">
											(optional)
										</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="A1234567"
											className="uppercase"
											{...field}
											onChange={(e) =>
												field.onChange(e.target.value.toUpperCase())
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="residentialAddress"
							render={({ field }) => (
								<FormItem className="sm:col-span-2">
									<FormLabel>Residential Address</FormLabel>
									<FormControl>
										<Input
											placeholder="House No, Street, City, PIN"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<DialogFooter className="sm:col-span-2 flex justify-end gap-3 mt-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => {
									form.reset();
									onClose();
								}}
							>
								Cancel
							</Button>
							<Button type="submit">Continue to details</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
}

// ---------------------------------------------------------------------------
// Edit Worker dialog — full tabbed form (personal / professional / visa /
// documents). Used both for editing an existing worker and for completing
// a newly-added worker's profile.
// ---------------------------------------------------------------------------
const visaSchema = z.object({
	contry: z.string().min(1, "Country is required"),
	duration: z.string().min(1, "Duration is required"),
	issueDate: z.string().min(1, "Issue date is required"),
	expiryDate: z.string().min(1, "Expiry date is required"),
	image: z.string().optional().or(z.literal("")),
});

const documentSchema = z.object({
	docName: z.string().min(1, "Document name is required"),
	docBase64: z.string().min(1, "Please upload a file"),
	docExtention: z.string().min(1, "File extension is required"),
});

const editWorkerSchema = z.object({
	personalInfo: z.object({
		firstName: z.string().min(1, "First name is required"),
		lastName: z.string().min(1, "Last name is required"),
		photo: z.string().optional().or(z.literal("")),
		email: z.string().email("Enter a valid email address"),
		phoneNumber: z
			.string()
			.regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),
		residentialAddress: z.string().min(5, "Address is required"),
		state: z.string().min(1, "State is required"),
		nationality: z.string().min(1, "Nationality is required"),
		passPortNumber: z.string().optional().or(z.literal("")),
	}),
	professionalInfo: z.object({
		experience: z.string().min(1, "Experience is required"),
		skills: z.string().min(1, "Add at least one skill"),
		specialization: z.string().min(1, "Add at least one specialization"),
		availability: z.string().min(1, "Availability is required"),
		company: z.string().min(1, "Company is required"),
		jobTitle: z.string().min(1, "Job title is required"),
		cv: z.string().optional().or(z.literal("")),
		status: z.string(),
	}),
	visaInfo: z.object({
		passportNumber: z.string().optional().or(z.literal("")),
		visa: z.array(visaSchema),
	}),
	documents: z.array(documentSchema),
});
type EditWorkerFormValues = z.infer<typeof editWorkerSchema>;

const fileToBase64 = (file: File): Promise<string> =>
	new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});

function EditWorkerDialog({
	open,
	worker,
	onClose,
	onSave,
}: {
	open: boolean;
	worker: WorkDataType | null;
	onClose: () => void;
	onSave: (worker: WorkDataType) => void;
}) {
	const form = useForm<EditWorkerFormValues>({
		resolver: zodResolver(editWorkerSchema),
		defaultValues: {
			personalInfo: {
				firstName: "",
				lastName: "",
				photo: "",
				email: "",
				phoneNumber: "",
				residentialAddress: "",
				state: "",
				nationality: "",
				passPortNumber: "",
			},
			professionalInfo: {
				experience: "",
				skills: "",
				specialization: "",
				availability: "",
				company: "",
				jobTitle: "",
				cv: "",
				status: "Pending",
			},
			visaInfo: { passportNumber: "", visa: [] },
			documents: [],
		},
	});

	const {
		fields: visaFields,
		append: appendVisa,
		remove: removeVisa,
	} = useFieldArray({
		control: form.control,
		name: "visaInfo.visa",
	});

	const {
		fields: documentFields,
		append: appendDocument,
		remove: removeDocument,
		update: updateDocument,
	} = useFieldArray({ control: form.control, name: "documents" });

	useEffect(() => {
		if (!worker) return;
		form.reset({
			personalInfo: { ...worker.personalInfo },
			professionalInfo: {
				...worker.professionalInfo,
				skills: worker.professionalInfo.skills?.join(", ") ?? "",
				specialization:
					worker.professionalInfo.specialization?.join(", ") ?? "",
			},
			visaInfo: {
				passportNumber: worker.visaInfo.passportNumber,
				visa: worker.visaInfo.visa ?? [],
			},
			documents: worker.documents ?? [],
		});
	}, [worker, form]);

	if (!worker) return null;

	const handleDocumentFileChange = async (
		index: number,
		file: File | undefined,
	) => {
		if (!file) return;
		const base64 = await fileToBase64(file);
		const extension = file.name.split(".").pop() ?? "";
		const current = form.getValues(`documents.${index}`);
		updateDocument(index, {
			...current,
			docBase64: base64,
			docExtention: extension,
			docName: current.docName || file.name.replace(/\.[^/.]+$/, ""),
		});
	};

	const onSubmit = (values: EditWorkerFormValues) => {
		const payload: WorkDataType = {
			...worker,
			personalInfo: values.personalInfo,
			professionalInfo: {
				...values.professionalInfo,
				skills: values.professionalInfo.skills
					.split(",")
					.map((s) => s.trim())
					.filter(Boolean),
				specialization: values.professionalInfo.specialization
					.split(",")
					.map((s) => s.trim())
					.filter(Boolean),
			},
			visaInfo: values.visaInfo,
			documents: values.documents,
		};
		onSave(payload);
	};

	return (
		<Dialog open={open} onOpenChange={(next) => !next && onClose()}>
			<DialogContent className="w-[95vw] sm:w-full sm:max-w-162.5 h-[90vh] sm:h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
				<DialogHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border shrink-0">
					<DialogTitle>Edit Worker</DialogTitle>
					<DialogDescription>
						Update {worker.personalInfo.firstName}{" "}
						{worker.personalInfo.lastName}&apos;s profile across all sections.
					</DialogDescription>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="flex-1 h-0 flex flex-col"
					>
						<Tabs
							defaultValue="personal"
							className="flex-1 h-0 flex flex-col px-4 sm:px-6 pt-4"
						>
							<TabsList className="bg-secondary w-full justify-start shrink-0 overflow-x-auto">
								<TabsTrigger value="personal" className="text-xs sm:text-sm">
									Personal Info
								</TabsTrigger>
								<TabsTrigger
									value="professional"
									className="text-xs sm:text-sm"
								>
									Professional Info
								</TabsTrigger>
								<TabsTrigger value="visa" className="text-xs sm:text-sm">
									VISA Info
								</TabsTrigger>
								<TabsTrigger value="documents" className="text-xs sm:text-sm">
									Documents
								</TabsTrigger>
							</TabsList>

							<TabsContent
								value="personal"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="personalInfo.firstName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>First Name</FormLabel>
												<FormControl>
													<Input placeholder="John" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.lastName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Last Name</FormLabel>
												<FormControl>
													<Input placeholder="Doe" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.email"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Email</FormLabel>
												<FormControl>
													<Input
														type="email"
														placeholder="john@example.com"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.phoneNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Phone Number</FormLabel>
												<FormControl>
													<Input
														placeholder="9876543210"
														maxLength={10}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.state"
										render={({ field }) => (
											<FormItem>
												<FormLabel>State</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select a state" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														{indianStates.map((state) => (
															<SelectItem key={state} value={state}>
																{state}
															</SelectItem>
														))}
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.nationality"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Nationality</FormLabel>
												<FormControl>
													<Input placeholder="Indian" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.passPortNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>
													Passport Number{" "}
													<span className="text-muted-foreground text-xs">
														(optional)
													</span>
												</FormLabel>
												<FormControl>
													<Input
														placeholder="P1234567"
														className="uppercase"
														{...field}
														onChange={(e) =>
															field.onChange(e.target.value.toUpperCase())
														}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.photo"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Photo URL</FormLabel>
												<FormControl>
													<Input placeholder="https://..." type="file" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.residentialAddress"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>Residential Address</FormLabel>
												<FormControl>
													<Input
														placeholder="House No, Street, City, PIN"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</TabsContent>

							<TabsContent
								value="professional"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="professionalInfo.jobTitle"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Job Title</FormLabel>
												<FormControl>
													<Input placeholder="Welder" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.company"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Company</FormLabel>
												<FormControl>
													<Input placeholder="L&T Construction" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.experience"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Experience</FormLabel>
												<FormControl>
													<Input placeholder="5 Years" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.availability"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Availability</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select availability" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Available">Available</SelectItem>
														<SelectItem value="Not Available">
															Not Available
														</SelectItem>
														<SelectItem value="On Notice">On Notice</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.status"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Status</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select status" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Approved">Approved</SelectItem>
														<SelectItem value="Pending">Pending</SelectItem>
														<SelectItem value="Rejected">Rejected</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.cv"
										render={({ field }) => (
											<FormItem>
												<FormLabel>CV URL</FormLabel>
												<FormControl>
													<Input placeholder="/mock/cv/worker.pdf" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.skills"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>
													Skills{" "}
													<span className="text-muted-foreground text-xs">
														(comma separated)
													</span>
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Welding, Fabrication, Safety"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.specialization"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>
													Specialization{" "}
													<span className="text-muted-foreground text-xs">
														(comma separated)
													</span>
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Industrial, Residential"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</TabsContent>

							<TabsContent
								value="visa"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="space-y-4">
									<FormField
										control={form.control}
										name="visaInfo.passportNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Passport Number</FormLabel>
												<FormControl>
													<Input placeholder="P1234567" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<Separator />
									<div className="flex items-center justify-between">
										<p className="text-sm font-medium text-foreground">
											VISA Records
										</p>
										<Button
											type="button"
											variant="outline"
											size="sm"
											onClick={() =>
												appendVisa({
													contry: "",
													duration: "",
													issueDate: "",
													expiryDate: "",
													image: "",
												})
											}
										>
											<Plus className="h-3.5 w-3.5" />
											Add VISA
										</Button>
									</div>
									{visaFields.length === 0 && (
										<p className="text-sm text-muted-foreground">
											No VISA records added.
										</p>
									)}
									{visaFields.map((visaField, index) => (
										<div
											key={visaField.id}
											className="rounded-lg border border-border p-4 space-y-4 relative"
										>
											<Button
												type="button"
												variant="ghost"
												size="icon"
												className="absolute top-2 right-2 h-7 w-7 text-destructive hover:text-destructive"
												onClick={() => removeVisa(index)}
											>
												<Trash2 className="h-3.5 w-3.5" />
											</Button>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pr-8">
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.contry`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Country</FormLabel>
															<FormControl>
																<Input placeholder="UAE" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.duration`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Duration</FormLabel>
															<FormControl>
																<Input placeholder="2 Years" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.issueDate`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Issue Date</FormLabel>
															<FormControl>
																<Input type="date" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.expiryDate`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Expiry Date</FormLabel>
															<FormControl>
																<Input type="date" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.image`}
													render={({ field }) => (
														<FormItem className="sm:col-span-2">
															<FormLabel>
																Image URL{" "}
																<span className="text-muted-foreground text-xs">
																	(optional)
																</span>
															</FormLabel>
															<FormControl>
																<Input
																	placeholder="/mock/visa/worker.png"
																	{...field}
																/>
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
											</div>
										</div>
									))}
								</div>
							</TabsContent>

							<TabsContent
								value="documents"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="space-y-4">
									<div className="flex items-center justify-between">
										<p className="text-sm font-medium text-foreground">
											Documents
										</p>
										<Button
											type="button"
											variant="outline"
											size="sm"
											onClick={() =>
												appendDocument({
													docName: "",
													docBase64: "",
													docExtention: "",
												})
											}
										>
											<Plus className="h-3.5 w-3.5" />
											Add Document
										</Button>
									</div>
									{documentFields.length === 0 && (
										<p className="text-sm text-muted-foreground">
											No documents added.
										</p>
									)}
									{documentFields.map((docField, index) => {
										const hasFile = form.watch(`documents.${index}.docBase64`);
										const extension = form.watch(
											`documents.${index}.docExtention`,
										);
										return (
											<div
												key={docField.id}
												className="rounded-lg border border-border p-4 space-y-4 relative"
											>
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
													<FormField
														control={form.control}
														name={`documents.${index}.docName`}
														render={({ field }) => (
															<FormItem>
																<FormLabel>Document Name</FormLabel>
																<FormControl>
																	<Input placeholder="Passport" {...field} />
																</FormControl>
																<FormMessage />
															</FormItem>
														)}
													/>
													<FormItem>
														<FormLabel>File</FormLabel>
														<FormControl>
															<div className="flex items-center gap-2">
																<label
																	htmlFor={`doc-upload-${index}`}
																	className="flex items-center gap-1.5 text-xs border border-border rounded-md px-3 py-2 cursor-pointer hover:bg-muted text-foreground"
																>
																	<Upload className="h-3.5 w-3.5" />
																	{hasFile ? "Replace file" : "Upload file"}
																</label>
																<input
																	id={`doc-upload-${index}`}
																	type="file"
																	className="hidden"
																	onChange={(e) =>
																		handleDocumentFileChange(
																			index,
																			e.target.files?.[0],
																		)
																	}
																/>
																{hasFile && (
																	<div className="flex items-center gap-1 text-xs text-muted-foreground">
																		<FileText className="h-3.5 w-3.5" />
																		<Badge
																			variant="outline"
																			className="uppercase text-[10px]"
																		>
																			{extension || "file"}
																		</Badge>
																	</div>
																)}
															</div>
														</FormControl>
														<FormMessage>
															{
																form.formState.errors.documents?.[index]
																	?.docBase64?.message
															}
														</FormMessage>
													</FormItem>
												</div>
											</div>
										);
									})}
								</div>
							</TabsContent>
						</Tabs>

						<DialogFooter className="px-4 sm:px-6 py-4 border-t border-border shrink-0">
							<Button type="button" variant="outline" onClick={onClose}>
								Cancel
							</Button>
							<Button type="submit">Save Changes</Button>
						</DialogFooter>
					</form>
				</Form>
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
	worker: WorkDataType | null;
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
								{worker?.personalInfo.firstName} {worker?.personalInfo.lastName}{" "}
								({worker?.professionalInfo.jobTitle || "No title"})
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
// Worker list (table) page
// ---------------------------------------------------------------------------
function WorkerListPage({
	workers,
	onView,
	onAdd,
	onEdit,
	onDelete,
}: {
	workers: WorkDataType[];
	onView: (w: WorkDataType) => void;
	onAdd: () => void;
	onEdit: (w: WorkDataType) => void;
	onDelete: (w: WorkDataType) => void;
}) {
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const filteredWorkers = useMemo(
		() =>
			workers.filter((item) => {
				const query = searchTerm.toLowerCase();
				const matchesSearch =
					item.personalInfo.firstName.toLowerCase().includes(query) ||
					item.personalInfo.lastName.toLowerCase().includes(query) ||
					item.personalInfo.email.toLowerCase().includes(query) ||
					item.personalInfo.phoneNumber.toLowerCase().includes(query) ||
					item.professionalInfo.skills.some((skill) =>
						skill.toLowerCase().includes(query),
					);
				const matchesStatus =
					statusFilter === "all" ||
					item.professionalInfo.status === statusFilter;
				return matchesSearch && matchesStatus;
			}),
		[workers, searchTerm, statusFilter],
	);

	const summary = useMemo(
		() => ({
			total: workers.length,
			approved: workers.filter(
				(item) => item.professionalInfo.status === "Approved",
			).length,
			pending: workers.filter(
				(item) => item.professionalInfo.status === "Pending",
			).length,
			rejected: workers.filter(
				(item) => item.professionalInfo.status === "Rejected",
			).length,
		}),
		[workers],
	);

	return (
		<div className="space-y-6">
			<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Workers</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">
						{summary.total}
					</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Total workforce tracked in the system.
					</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Approved</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">
						{summary.approved}
					</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Workers ready for deployment.
					</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Pending</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">
						{summary.pending}
					</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Candidates awaiting review.
					</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Rejected</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">
						{summary.rejected}
					</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Profiles removed from active sourcing.
					</p>
				</div>
			</div>

			<Card className="rounded-4xl border border-border bg-card shadow-sm">
				<CardHeader className="border-b border-border pb-4">
					<div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
						<div>
							<CardTitle className="text-2xl font-semibold tracking-tight">
								Worker profiles
							</CardTitle>
							<CardDescription>
								Browse, inspect, and manage your worker pipeline.
							</CardDescription>
						</div>
						<div className="flex flex-wrap gap-2">
							<Button onClick={onAdd}>
								<Plus />
								Add workers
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
					<div className="grid gap-3 lg:grid-cols-[1.7fr_220px] xl:grid-cols-[1.8fr_220px]">
						<div className="relative min-w-0">
							<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								placeholder="Search workers..."
								value={searchTerm}
								onChange={(event) => setSearchTerm(event.target.value)}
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

					<div className="overflow-x-auto rounded-3xl border border-border bg-background">
						<Table className="min-w-250">
							<TableHeader className="bg-muted/60">
								<TableRow>
									<TableHead>First Name</TableHead>
									<TableHead>Last Name</TableHead>
									<TableHead>Email</TableHead>
									<TableHead>Phone</TableHead>
									<TableHead>Skill</TableHead>
									<TableHead>Experience</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="sticky right-0 bg-muted/60 text-right">
										Actions
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredWorkers.map((item) => (
									<TableRow
										key={item.id}
										className="cursor-pointer hover:bg-muted"
										onClick={() => onView(item)}
									>
										<TableCell>{item.personalInfo.firstName}</TableCell>
										<TableCell>{item.personalInfo.lastName}</TableCell>
										<TableCell className="text-muted-foreground">
											{item.personalInfo.email}
										</TableCell>
										<TableCell className="text-muted-foreground">
											{item.personalInfo.phoneNumber}
										</TableCell>
										<TableCell className="text-muted-foreground">
											{item.professionalInfo.skills[0] || "—"}
										</TableCell>
										<TableCell>
											{item.professionalInfo.experience || "—"}
										</TableCell>
										<TableCell>
											<StatusPill status={item.professionalInfo.status} />
										</TableCell>
										<TableCell
											className="sticky right-0 bg-background"
											onClick={(e) => e.stopPropagation()}
										>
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
										<TableCell
											colSpan={8}
											className="py-10 text-center text-sm text-muted-foreground"
										>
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
// Root page — owns all state and switches between list / detail views,
// and renders the add / edit / delete dialogs.
// ---------------------------------------------------------------------------
type ViewMode = "list" | "detail";

export default function WorkerManagementPage() {
	const [workers, setWorkers] = useState<WorkDataType[]>(initialWorkers);
	const [view, setView] = useState<ViewMode>("list");
	const [selectedWorker, setSelectedWorker] = useState<WorkDataType | null>(
		null,
	);

	const [isAddOpen, setIsAddOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [workerForEdit, setWorkerForEdit] = useState<WorkDataType | null>(null);
	const [workerForDelete, setWorkerForDelete] = useState<WorkDataType | null>(
		null,
	);

	const handleView = (worker: WorkDataType) => {
		setSelectedWorker(worker);
		setView("detail");
	};

	const handleBackToList = () => {
		setView("list");
		setSelectedWorker(null);
	};

	const handleAdd = () => setIsAddOpen(true);

	const handleWorkerCreated = (worker: WorkDataType) => {
		setWorkers((prev) => [worker, ...prev]);
		setIsAddOpen(false);
		setWorkerForEdit(worker);
		setIsEditOpen(true);
	};

	const handleEdit = (worker: WorkDataType) => {
		setWorkerForEdit(worker);
		setIsEditOpen(true);
	};

	const handleSaveEdit = (updated: WorkDataType) => {
		setWorkers((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
		if (selectedWorker?.id === updated.id) setSelectedWorker(updated);
		setIsEditOpen(false);
		setWorkerForEdit(null);
	};

	const handleUpdateWorker = (updated: WorkDataType) => {
		setWorkers((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
		setSelectedWorker(updated);
	};

	const handleDelete = (worker: WorkDataType) => {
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
		<div className=" bg-background text-foreground">
			{view === "list" ? (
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
			) : (
				selectedWorker && (
					<EmployeeMasterRecord
						worker={selectedWorker}
						onBack={handleBackToList}
						onEdit={() => handleEdit(selectedWorker)}
						onUpdateWorker={handleUpdateWorker}
					/>
				)
			)}

			<AddWorkerDialog
				open={isAddOpen}
				onClose={() => setIsAddOpen(false)}
				onCreated={handleWorkerCreated}
			/>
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