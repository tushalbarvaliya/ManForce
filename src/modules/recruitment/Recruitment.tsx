import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
	AlertTriangle,
	CalendarIcon,
	Check,
	Eye,
	Pencil,
	Plus,
	Trash2,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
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
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const recruitmentSchema = z
	.object({
		// Commercial approval gate validation
		gate1QuotationRef: z.string().min(1, "Required"),
		gate2ClientApprovalDate: z.date().optional().nullable(),

		// A · Trigger & recruitment type
		triggerType: z.enum(["Trigger A", "Trigger B"]),
		recruitmentType: z.enum(["Local", "Overseas", "Redeployment"]),
		mobilizationPath: z.enum(["Direct", "Phased", "Standby Pool"]),

		// B · Manpower requirement details
		clientName: z.string().min(1),
		projectSite: z.string().min(1),
		contractRefNo: z.string().optional(),
		jobCategory: z.string().min(1),
		quantityRequired: z.number().min(1),
		requiredStartDate: z.date(),
		ratePerHour: z.string().optional(),
		costResponsibility: z.enum(["Company Borne", "Client Borne", "Shared"]),
		accommodationArrangement: z.enum([
			"Company Camp",
			"Client Provided",
			"Self Arranged",
		]),
		specialRequirements: z.string().optional(),

		// C · Overseas readiness (only when recruitmentType === "Overseas")
		visaQuotaStatus: z
			.enum(["Available", "Not Available", "Pending"])
			.optional(),
		attestationRequired: z.enum(["Yes", "No"]).optional(),
		sourcingAgency: z.string().optional(),

		// D · Approval & authorization
		raisedBy: z.string().min(1),
		authorizedBy: z.string().min(1),
		requirementDate: z.date(),

		status: z.enum([
			"Draft",
			"Pending Approval",
			"Approved",
			"Recruitment Started",
			"Closed",
			"Cancelled",
		]),
	})
	.refine(
		(data) =>
			data.triggerType !== "Trigger B" || !!data.gate2ClientApprovalDate,
		{
			message: "Gate 2 client approval date is required for Trigger B",
			path: ["gate2ClientApprovalDate"],
		},
	);

export type RecruitmentFormValues = z.infer<typeof recruitmentSchema>;

interface RecruitmentRequest {
	requestNo: string;
	gate1QuotationRef: string;
	gate2ClientApprovalDate: string | null;
	triggerType: "Trigger A" | "Trigger B";
	recruitmentType: "Local" | "Overseas" | "Redeployment";
	mobilizationPath: "Direct" | "Phased" | "Standby Pool";
	clientName: string;
	projectSite: string;
	contractRefNo: string;
	jobCategory: string;
	quantityRequired: number;
	requiredStartDate: string;
	ratePerHour: string;
	costResponsibility: "Company Borne" | "Client Borne" | "Shared";
	accommodationArrangement:
		| "Company Camp"
		| "Client Provided"
		| "Self Arranged";
	specialRequirements: string;
	visaQuotaStatus: "Available" | "Not Available" | "Pending" | null;
	attestationRequired: "Yes" | "No" | null;
	sourcingAgency: string | null;
	raisedBy: string;
	authorizedBy: string;
	requirementDate: string;
	status:
		| "Draft"
		| "Pending Approval"
		| "Approved"
		| "Recruitment Started"
		| "Closed"
		| "Cancelled";
}

const RECRUITMENT_DATA: RecruitmentRequest[] = [
	{
		requestNo: "MF/REQ/2026/001",
		gate1QuotationRef: "MF/QT/2026/041",
		gate2ClientApprovalDate: "10/01/2026",
		triggerType: "Trigger B",
		recruitmentType: "Local",
		mobilizationPath: "Direct",
		clientName: "QD-SBG Construction",
		projectSite: "PWA DS140-P04",
		contractRefNo: "QDSBG/PWA/MPC/MTC/2025/0002",
		jobCategory: "Rigger",
		quantityRequired: 12,
		requiredStartDate: "15/02/2026",
		ratePerHour: "18 QAR/hr",
		costResponsibility: "Company Borne",
		accommodationArrangement: "Company Camp",
		specialRequirements: "NEBOSH certification required for 2 riggers.",
		visaQuotaStatus: "Not Available",
		attestationRequired: "No",
		sourcingAgency: "In-house",
		raisedBy: "Ops Coordination",
		authorizedBy: "Ahmed Al-Farsi",
		requirementDate: "05/01/2026",
		status: "Recruitment Started",
	},
	{
		requestNo: "MF/REQ/2026/002",
		gate1QuotationRef: "MF/QT/2026/052",
		gate2ClientApprovalDate: null,
		triggerType: "Trigger A",
		recruitmentType: "Overseas",
		mobilizationPath: "Phased",
		clientName: "Global Manufacturing Ltd.",
		projectSite: "Ras Laffan Expansion",
		contractRefNo: "GML/RL/2026/0011",
		jobCategory: "Electrician",
		quantityRequired: 25,
		requiredStartDate: "01/04/2026",
		ratePerHour: "1,850 QAR/mo",
		costResponsibility: "Client Borne",
		accommodationArrangement: "Client Provided",
		specialRequirements: "Valid GCC electrical license preferred.",
		visaQuotaStatus: "Pending",
		attestationRequired: "Yes",
		sourcingAgency: "Manforce Overseas Sourcing",
		raisedBy: "Planning Desk",
		authorizedBy: "Sara Ibrahim",
		requirementDate: "12/01/2026",
		status: "Pending Approval",
	},
	{
		requestNo: "MF/REQ/2026/003",
		gate1QuotationRef: "MF/QT/2026/060",
		gate2ClientApprovalDate: "20/01/2026",
		triggerType: "Trigger B",
		recruitmentType: "Redeployment",
		mobilizationPath: "Standby Pool",
		clientName: "FinEdge Bank",
		projectSite: "HQ Fit-out Phase 2",
		contractRefNo: "FEB/HQ/2026/0004",
		jobCategory: "Mason",
		quantityRequired: 6,
		requiredStartDate: "01/03/2026",
		ratePerHour: "16 QAR/hr",
		costResponsibility: "Shared",
		accommodationArrangement: "Self Arranged",
		specialRequirements: "",
		visaQuotaStatus: "Not Available",
		attestationRequired: "No",
		sourcingAgency: "In-house",
		raisedBy: "Site Supervisor",
		authorizedBy: "Ahmed Al-Farsi",
		requirementDate: "18/01/2026",
		status: "Approved",
	},
	{
		requestNo: "MF/REQ/2026/004",
		gate1QuotationRef: "MF/QT/2026/033",
		gate2ClientApprovalDate: null,
		triggerType: "Trigger A",
		recruitmentType: "Local",
		mobilizationPath: "Direct",
		clientName: "TechVision Inc.",
		projectSite: "Data Center Build",
		contractRefNo: "TVI/DC/2025/0090",
		jobCategory: "Helper",
		quantityRequired: 8,
		requiredStartDate: "10/02/2026",
		ratePerHour: "12 QAR/hr",
		costResponsibility: "Company Borne",
		accommodationArrangement: "Company Camp",
		specialRequirements: "",
		visaQuotaStatus: "Not Available",
		attestationRequired: "No",
		sourcingAgency: "In-house",
		raisedBy: "Ops Coordination",
		authorizedBy: "Sara Ibrahim",
		requirementDate: "02/01/2026",
		status: "Draft",
	},
	{
		requestNo: "MF/REQ/2026/005",
		gate1QuotationRef: "MF/QT/2025/210",
		gate2ClientApprovalDate: "28/12/2025",
		triggerType: "Trigger B",
		recruitmentType: "Overseas",
		mobilizationPath: "Phased",
		clientName: "Nova Solutions",
		projectSite: "Port Expansion Package 3",
		contractRefNo: "NS/PE3/2025/0077",
		jobCategory: "Welder",
		quantityRequired: 15,
		requiredStartDate: "05/01/2026",
		ratePerHour: "2,100 QAR/mo",
		costResponsibility: "Client Borne",
		accommodationArrangement: "Client Provided",
		specialRequirements: "AWS certification mandatory.",
		visaQuotaStatus: "Available",
		attestationRequired: "Yes",
		sourcingAgency: "Al Wasl Manpower Agency",
		raisedBy: "Planning Desk",
		authorizedBy: "Ahmed Al-Farsi",
		requirementDate: "20/12/2025",
		status: "Closed",
	},
];

function parseDateString(value: string | null | undefined): Date | undefined {
	if (!value) return undefined;
	const parts = value.split("/");
	if (parts.length === 3) {
		const [day, month, year] = parts.map(Number);
		const parsed = new Date(year, month - 1, day);
		if (!Number.isNaN(parsed.getTime())) return parsed;
	}
	const fallback = new Date(value);
	return Number.isNaN(fallback.getTime()) ? undefined : fallback;
}

function mapRequestToFormValues(
	request: RecruitmentRequest,
): RecruitmentFormValues {
	return {
		gate1QuotationRef: request.gate1QuotationRef,
		gate2ClientApprovalDate: parseDateString(request.gate2ClientApprovalDate),
		triggerType: request.triggerType,
		recruitmentType: request.recruitmentType,
		mobilizationPath: request.mobilizationPath,
		clientName: request.clientName,
		projectSite: request.projectSite,
		contractRefNo: request.contractRefNo,
		jobCategory: request.jobCategory,
		quantityRequired: request.quantityRequired,
		requiredStartDate: parseDateString(request.requiredStartDate) as Date,
		ratePerHour: request.ratePerHour,
		costResponsibility: request.costResponsibility,
		accommodationArrangement: request.accommodationArrangement,
		specialRequirements: request.specialRequirements,
		visaQuotaStatus: request.visaQuotaStatus ?? undefined,
		attestationRequired: request.attestationRequired ?? undefined,
		sourcingAgency: request.sourcingAgency ?? undefined,
		raisedBy: request.raisedBy,
		authorizedBy: request.authorizedBy,
		requirementDate: parseDateString(request.requirementDate) as Date,
		status: request.status,
	};
}

const clients = [
	"Acme Technologies",
	"Global Manufacturing Ltd.",
	"Nova Solutions",
	"TechVision Inc.",
	"FinEdge Bank",
	"QD-SBG Construction",
];

const authorizers = ["Ahmed Al-Farsi", "Sara Ibrahim", "Operations Head"];

const statusBadge: Record<string, string> = {
	Draft: "bg-transparent text-muted-foreground border-dashed border-border",
	"Pending Approval":
		"bg-chart-2/15 text-chart-2 border-chart-2/40 dark:text-chart-2",
	Approved: "bg-chart-4/15 text-chart-4 border-chart-4/40 dark:text-chart-4",
	"Recruitment Started": "bg-primary text-primary-foreground border-primary",
	Closed: "bg-foreground text-background border-foreground",
	Cancelled:
		"bg-transparent text-muted-foreground/60 border-border line-through",
};

const statusOptions = Object.keys(statusBadge);

function Badge({
	value,
	variant,
}: {
	value: string;
	variant: "status" | "outline";
}) {
	const styles =
		variant === "status"
			? statusBadge[value]
			: "bg-transparent text-muted-foreground border-border";

	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide whitespace-nowrap",
				styles,
			)}
		>
			{value}
		</span>
	);
}

function RecruitmentPage() {
	const [search, setSearch] = useState("");
	const [triggerType, setTriggerType] = useState("all");
	const [recruitmentType, setRecruitmentType] = useState("all");
	const [status, setStatus] = useState("all");
	const [open, setOpen] = useState(false);

	const [requests, setRequests] =
		useState<RecruitmentRequest[]>(RECRUITMENT_DATA);

	const [selectedRequest, setSelectedRequest] =
		useState<RecruitmentRequest | null>(null);

	const [editRequest, setEditRequest] = useState<RecruitmentRequest | null>(
		null,
	);

	const [deleteRequest, setDeleteRequest] = useState<RecruitmentRequest | null>(
		null,
	);

	// Bulk import
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	// Bulk status update
	const [bulkAction, setBulkAction] = useState("Send Notification");
	const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

	const handleConfirmDelete = () => {
		if (!deleteRequest) return;
		setRequests((prev) =>
			prev.filter((item) => item.requestNo !== deleteRequest.requestNo),
		);
		setDeleteRequest(null);
	};

	const handleResetFilters = () => {
		setSearch("");
		setTriggerType("all");
		setRecruitmentType("all");
		setStatus("all");
	};

	const nextRequestNo = () => {
		const n = requests.length + 1;
		return `MF/REQ/2026/${String(n).padStart(3, "0")}`;
	};

	const formValuesToRequest = (
		data: Partial<RecruitmentFormValues>,
		requestNo: string,
	): RecruitmentRequest => ({
		requestNo,
		gate1QuotationRef: data.gate1QuotationRef ?? "",
		gate2ClientApprovalDate: data.gate2ClientApprovalDate
			? format(data.gate2ClientApprovalDate, "dd/MM/yyyy")
			: null,
		triggerType: data.triggerType ?? "Trigger A",
		recruitmentType: data.recruitmentType ?? "Local",
		mobilizationPath: data.mobilizationPath ?? "Direct",
		clientName: data.clientName ?? "",
		projectSite: data.projectSite ?? "",
		contractRefNo: data.contractRefNo ?? "",
		jobCategory: data.jobCategory ?? "",
		quantityRequired: data.quantityRequired ?? 0,
		requiredStartDate: data.requiredStartDate
			? format(data.requiredStartDate, "dd/MM/yyyy")
			: "",
		ratePerHour: data.ratePerHour ?? "",
		costResponsibility: data.costResponsibility ?? "Company Borne",
		accommodationArrangement: data.accommodationArrangement ?? "Company Camp",
		specialRequirements: data.specialRequirements ?? "",
		visaQuotaStatus: data.visaQuotaStatus ?? null,
		attestationRequired: data.attestationRequired ?? null,
		sourcingAgency: data.sourcingAgency ?? null,
		raisedBy: data.raisedBy ?? "",
		authorizedBy: data.authorizedBy ?? "",
		requirementDate: data.requirementDate
			? format(data.requirementDate, "dd/MM/yyyy")
			: format(new Date(), "dd/MM/yyyy"),
		status: data.status ?? "Draft",
	});

	const handleAddRecruitment = (data: RecruitmentFormValues) => {
		const newRequest = formValuesToRequest(data, nextRequestNo());
		setRequests((prev) => [newRequest, ...prev]);
		setOpen(false);
	};

	const handleEditSubmit = (data: RecruitmentFormValues) => {
		if (!editRequest) return;

		setRequests((prev) =>
			prev.map((item) =>
				item.requestNo === editRequest.requestNo
					? formValuesToRequest(data, editRequest.requestNo)
					: item,
			),
		);

		setEditRequest(null);
	};

	const handleSaveDraft = (
		data: Partial<RecruitmentFormValues>,
		existingRequestNo?: string,
	) => {
		const draftData: Partial<RecruitmentFormValues> = {
			...data,
			status: "Draft",
		};

		if (existingRequestNo) {
			setRequests((prev) =>
				prev.map((item) =>
					item.requestNo === existingRequestNo
						? formValuesToRequest(draftData, existingRequestNo)
						: item,
				),
			);
			setEditRequest(null);
		} else {
			const newRequest = formValuesToRequest(draftData, nextRequestNo());
			setRequests((prev) => [newRequest, ...prev]);
			setOpen(false);
		}
	};

	const filteredRecruitments = useMemo(() => {
		return requests.filter((item) => {
			const searchText = search.toLowerCase();

			const matchesSearch =
				item.requestNo.toLowerCase().includes(searchText) ||
				item.clientName.toLowerCase().includes(searchText) ||
				item.projectSite.toLowerCase().includes(searchText) ||
				item.jobCategory.toLowerCase().includes(searchText) ||
				item.raisedBy.toLowerCase().includes(searchText);

			const matchesTrigger =
				triggerType === "all" || item.triggerType === triggerType;

			const matchesType =
				recruitmentType === "all" || item.recruitmentType === recruitmentType;

			const matchesStatus = status === "all" || item.status === status;

			return matchesSearch && matchesTrigger && matchesType && matchesStatus;
		});
	}, [requests, search, triggerType, recruitmentType, status]);

	// --- Bulk import -------------------------------------------------------

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSelectedFile(e.target.files?.[0] ?? null);
	};

	const handleUploadValidate = () => {
		if (!selectedFile) return;
		// TODO: wire up to a real parser/validator + duplicate check on the
		// backend. For now this just clears the picker once "processed".
		console.log("Validating and importing", selectedFile.name);
		setSelectedFile(null);
		if (fileInputRef.current) fileInputRef.current.value = "";
	};

	const escapeCsvValue = (value: unknown) => {
		const str = String(value ?? "");
		return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
	};

	const downloadCsv = (filename: string, rows: (string | number)[][]) => {
		const csvContent = rows
			.map((row) => row.map(escapeCsvValue).join(","))
			.join("\n");
		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = filename;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};

	const handleDownloadTemplate = () => {
		const headers = [
			"gate1QuotationRef",
			"gate2ClientApprovalDate",
			"triggerType",
			"recruitmentType",
			"mobilizationPath",
			"clientName",
			"projectSite",
			"contractRefNo",
			"jobCategory",
			"quantityRequired",
			"requiredStartDate",
			"ratePerHour",
			"costResponsibility",
			"accommodationArrangement",
			"specialRequirements",
			"visaQuotaStatus",
			"attestationRequired",
			"sourcingAgency",
			"raisedBy",
			"authorizedBy",
			"requirementDate",
			"status",
		];
		downloadCsv("recruitment-template.csv", [headers]);
	};

	// --- Row selection & bulk status update --------------------------------

	const toggleRowSelected = (requestNo: string) => {
		setSelectedRows((prev) => {
			const next = new Set(prev);
			if (next.has(requestNo)) {
				next.delete(requestNo);
			} else {
				next.add(requestNo);
			}
			return next;
		});
	};

	const toggleSelectAll = () => {
		setSelectedRows((prev) =>
			prev.size === filteredRecruitments.length
				? new Set()
				: new Set(filteredRecruitments.map((r) => r.requestNo)),
		);
	};

	const bulkStatusMap: Record<string, RecruitmentRequest["status"]> = {
		"Mark Approved": "Approved",
		"Mark Recruitment Started": "Recruitment Started",
		"Mark Closed": "Closed",
		"Mark Cancelled": "Cancelled",
	};

	const handleApplyToSelected = () => {
		if (selectedRows.size === 0) return;

		if (bulkAction === "Send Notification") {
			// TODO: wire up to a real notification service.
			console.log("Notifying requests", Array.from(selectedRows));
		} else {
			const nextStatus = bulkStatusMap[bulkAction];
			if (nextStatus) {
				setRequests((prev) =>
					prev.map((item) =>
						selectedRows.has(item.requestNo)
							? { ...item, status: nextStatus }
							: item,
					),
				);
			}
		}

		setSelectedRows(new Set());
	};

	// --- Export & reports ----------------------------------------------------

	const exportColumns: { key: keyof RecruitmentRequest; label: string }[] = [
		{ key: "requestNo", label: "Request No" },
		{ key: "clientName", label: "Client" },
		{ key: "projectSite", label: "Project / Site" },
		{ key: "jobCategory", label: "Job Category" },
		{ key: "quantityRequired", label: "Qty" },
		{ key: "triggerType", label: "Trigger Type" },
		{ key: "recruitmentType", label: "Recruitment Type" },
		{ key: "mobilizationPath", label: "Mobilization Path" },
		{ key: "requiredStartDate", label: "Required Start" },
		{ key: "status", label: "Status" },
	];

	const handleExport = (type: "excel" | "pdf" | "csv") => {
		if (type === "pdf") {
			// No PDF library wired up yet — fall back to the browser's print
			// dialog, where the user can choose "Save as PDF".
			window.print();
			return;
		}

		const rows: (string | number)[][] = [
			exportColumns.map((col) => col.label),
			...filteredRecruitments.map((item) =>
				exportColumns.map((col) => item[col.key] ?? ""),
			),
		];

		// Excel opens CSV directly. Swap in a real .xlsx writer (e.g. SheetJS)
		// if a native workbook is required.
		const extension = type === "excel" ? "xls" : "csv";
		downloadCsv(`recruitment-requests.${extension}`, rows);
	};

	return (
		<div className="min-h-screen bg-background text-foreground transition-colors duration-200">
			{/* page title */}
			<div className="mx-auto max-w-350 space-y-6 my-2">
				<div>
					<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
						Recruitment
					</p>
					<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
						Active Requirements & Pipeline
					</h1>
				</div>
			</div>

			<div className="mx-auto max-w-375">
				<AddRecruitmentDialog
					open={open}
					onOpenChange={setOpen}
					onSubmit={handleAddRecruitment}
					onSaveDraft={(data) => handleSaveDraft(data)}
				/>
				<Card className="mb-4">
					<CardHeader className="space-y-8 border-b bg-muted/20">
						{/* Filters */}
						<div className="grid gap-6 lg:grid-cols-12">
							{/* Search */}
							<div className="lg:col-span-6 space-y-2">
								<Label className="text-xs font-bold uppercase tracking-wider">
									Search Requisition / Role
								</Label>

								<Input
									placeholder="Search by job title, site, HR code..."
									value={search}
									onChange={(e) => setSearch(e.target.value)}
								/>
							</div>

							{/* Trigger Type */}
							<div className="lg:col-span-3 space-y-2">
								<Label className="text-xs font-bold uppercase tracking-wider">
									Trigger Type
								</Label>

								<Select value={triggerType} onValueChange={setTriggerType}>
									<SelectTrigger className="h-12 w-full">
										<SelectValue placeholder="All Types" />
									</SelectTrigger>

									<SelectContent>
										<SelectItem value="all">All Types</SelectItem>
										<SelectItem value="Trigger A">Trigger A</SelectItem>
										<SelectItem value="Trigger B">Trigger B</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Recruitment Type */}
							<div className="lg:col-span-3 space-y-2">
								<Label className="text-xs font-bold uppercase tracking-wider">
									Recruitment Type
								</Label>

								<Select
									value={recruitmentType}
									onValueChange={setRecruitmentType}
								>
									<SelectTrigger className="h-12 w-full">
										<SelectValue placeholder="All" />
									</SelectTrigger>

									<SelectContent>
										<SelectItem value="all">All</SelectItem>
										<SelectItem value="Local">Local</SelectItem>
										<SelectItem value="Overseas">Overseas</SelectItem>
										<SelectItem value="Redeployment">Redeployment</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Status */}
							<div className="lg:col-span-3 lg:col-start-7 space-y-2">
								<Label className="text-xs font-bold uppercase tracking-wider">
									Status
								</Label>
								<Select value={status} onValueChange={setStatus}>
									<SelectTrigger className="h-12 w-full">
										<SelectValue placeholder="All" />
									</SelectTrigger>

									<SelectContent>
										<SelectItem value="all">All</SelectItem>
										{statusOptions.map((s) => (
											<SelectItem key={s} value={s}>
												{s}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Actions */}
						<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
							<div className="flex gap-3">
								<Button type="button" className="px-8">
									Apply Filters
								</Button>

								<Button
									type="button"
									variant="outline"
									onClick={handleResetFilters}
								>
									Reset
								</Button>
							</div>

							<Button
								onClick={() => setOpen(true)}
								className="bg-primary text-primary-foreground hover:bg-primary/90"
							>
								<Plus className="mr-2 h-4 w-4" />
								New request
							</Button>
						</div>
					</CardHeader>
				</Card>
				<div className="grid gap-4 sm:grid-cols-5 md:grid-cols-7 mb-6">
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								12
							</h1>
							<p className="text-xs">Open Req.</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								34
							</h1>
							<p className="text-xs">Sourcing</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								21
							</h1>
							<p className="text-xs">Shortlisted</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								15
							</h1>
							<p className="text-xs">Interviewed</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								9
							</h1>
							<p className="text-xs">Selected</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								7
							</h1>
							<p className="text-xs">Offer Issued</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="flex justify-center flex-col items-center">
							<h1 className="text-3xl text-secondary-foreground font-bold">
								5
							</h1>
							<p className="text-xs">Accepted</p>
						</CardContent>
					</Card>
				</div>

				{editRequest && (
					<RecruitmentFormDialog
						open={!!editRequest}
						onOpenChange={(open) => !open && setEditRequest(null)}
						onSubmit={handleEditSubmit}
						onSaveDraft={(data) => handleSaveDraft(data, editRequest.requestNo)}
						defaultValues={mapRequestToFormValues(editRequest)}
						title="Edit recruitment request"
						submitLabel="Save changes"
					/>
				)}

				<Card className="rounded-4xl border border-border bg-card shadow-sm">
					<CardHeader className="border-b bg-muted/20 p-0">
						<div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
							{/* Bulk import */}
							<div className="space-y-3 p-5">
								<p className="text-xs font-bold uppercase tracking-wider text-foreground">
									Bulk import (upload Excel / CSV)
								</p>

								<input
									ref={fileInputRef}
									type="file"
									accept=".xlsx,.csv"
									className="hidden"
									onChange={handleFileChange}
								/>

								<button
									type="button"
									onClick={() => fileInputRef.current?.click()}
									className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-border bg-background px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
								>
									{selectedFile
										? selectedFile.name
										: "Choose file — .xlsx or .csv"}
								</button>

								<div className="flex flex-wrap gap-2">
									<Button
										type="button"
										size="sm"
										disabled={!selectedFile}
										onClick={handleUploadValidate}
										className="bg-primary text-primary-foreground hover:bg-primary/90"
									>
										Upload & validate
									</Button>
									<Button
										type="button"
										size="sm"
										variant="outline"
										onClick={handleDownloadTemplate}
									>
										Download template
									</Button>
								</div>

								<p className="text-xs italic text-muted-foreground">
									System validates format, flags errors before import.
									Duplicate check included.
								</p>
							</div>

							{/* Bulk status update */}
							<div className="space-y-3 p-5">
								<p className="text-xs font-bold uppercase tracking-wider text-foreground">
									Bulk status update
								</p>

								<div className="space-y-2">
									<Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
										Select action
									</Label>
									<Select value={bulkAction} onValueChange={setBulkAction}>
										<SelectTrigger className="h-10 w-full bg-background">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="Send Notification">
												Send Notification
											</SelectItem>
											<SelectItem value="Mark Approved">
												Mark Approved
											</SelectItem>
											<SelectItem value="Mark Recruitment Started">
												Mark Recruitment Started
											</SelectItem>
											<SelectItem value="Mark Closed">Mark Closed</SelectItem>
											<SelectItem value="Mark Cancelled">
												Mark Cancelled
											</SelectItem>
										</SelectContent>
									</Select>
								</div>

								<Button
									type="button"
									size="sm"
									variant="outline"
									disabled={selectedRows.size === 0}
									onClick={handleApplyToSelected}
								>
									Apply to selected
									{selectedRows.size > 0 ? ` (${selectedRows.size})` : ""}
								</Button>

								<p className="text-xs italic text-muted-foreground">
									Select rows from the table below using checkboxes, then
									apply an action.
								</p>
							</div>

							{/* Export & reports */}
							<div className="space-y-3 p-5">
								<p className="text-xs font-bold uppercase tracking-wider text-foreground">
									Export & reports
								</p>

								<div className="flex flex-wrap gap-2">
									<Button
										type="button"
										size="sm"
										variant="outline"
										onClick={() => handleExport("excel")}
									>
										Export to Excel
									</Button>
									<Button
										type="button"
										size="sm"
										variant="outline"
										onClick={() => handleExport("pdf")}
									>
										Export to PDF
									</Button>
									<Button
										type="button"
										size="sm"
										variant="outline"
										onClick={() => handleExport("csv")}
									>
										Export to CSV
									</Button>
								</div>

								<p className="text-xs italic text-muted-foreground">
									Export current filtered view or full dataset.
								</p>
							</div>
						</div>
					</CardHeader>

					<CardContent className="space-y-5 pt-1">
						<div className="overflow-x-auto rounded-3xl border border-border bg-background">
							<Table className="min-w-300">
								<TableHeader className="bg-muted/60">
									<TableRow>
										<TableHead className="w-10">
											<Checkbox
												checked={
													filteredRecruitments.length > 0 &&
													selectedRows.size === filteredRecruitments.length
												}
												onCheckedChange={toggleSelectAll}
												aria-label="Select all rows"
											/>
										</TableHead>
										<TableHead>Request no</TableHead>
										<TableHead>Client</TableHead>
										<TableHead>Project / Site</TableHead>
										<TableHead>Job category</TableHead>
										<TableHead className="text-center">Qty</TableHead>
										<TableHead>Trigger type</TableHead>
										<TableHead>Recruitment type</TableHead>
										<TableHead>Mobilization path</TableHead>
										<TableHead>Required start</TableHead>
										<TableHead>Gate 1</TableHead>
										<TableHead>Gate 2</TableHead>
										<TableHead>Status</TableHead>
										<TableHead className="sticky right-0 text-right bg-background">
											Actions
										</TableHead>
									</TableRow>
								</TableHeader>

								<TableBody>
									{filteredRecruitments.length > 0 ? (
										filteredRecruitments.map((request) => (
											<TableRow
												key={request.requestNo}
												className="cursor-pointer border-border hover:bg-muted"
											>
												<TableCell onClick={(e) => e.stopPropagation()}>
													<Checkbox
														checked={selectedRows.has(request.requestNo)}
														onCheckedChange={() =>
															toggleRowSelected(request.requestNo)
														}
														aria-label={`Select ${request.requestNo}`}
													/>
												</TableCell>
												<TableCell className="font-medium text-foreground">
													{request.requestNo}
												</TableCell>
												<TableCell className="text-muted-foreground">
													{request.clientName}
												</TableCell>
												<TableCell className="text-muted-foreground">
													{request.projectSite}
												</TableCell>
												<TableCell className="text-muted-foreground">
													{request.jobCategory}
												</TableCell>
												<TableCell className="text-center tabular-nums">
													{request.quantityRequired}
												</TableCell>
												<TableCell>
													<Badge
														value={request.triggerType}
														variant="outline"
													/>
												</TableCell>
												<TableCell>
													<Badge
														value={request.recruitmentType}
														variant="outline"
													/>
												</TableCell>
												<TableCell className="text-muted-foreground">
													{request.mobilizationPath}
												</TableCell>
												<TableCell className="text-muted-foreground tabular-nums">
													{request.requiredStartDate}
												</TableCell>
												<TableCell className="text-muted-foreground tabular-nums">
													{request.gate1QuotationRef ? <Check /> : "N/A"}
												</TableCell>
												<TableCell className="text-muted-foreground tabular-nums">
													{request.gate2ClientApprovalDate ? <Check /> : "N/A"}
												</TableCell>
												<TableCell>
													<Badge value={request.status} variant="status" />
												</TableCell>
												<TableCell
													className="text-right sticky right-0 bg-background"
													onClick={(e) => e.stopPropagation()}
												>
													<div className="flex items-center justify-end gap-1">
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 text-muted-foreground hover:text-foreground"
															onClick={() => setSelectedRequest(request)}
															aria-label={`View ${request.requestNo}`}
														>
															<Eye className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 text-muted-foreground hover:text-foreground"
															onClick={() => setEditRequest(request)}
															aria-label={`Edit ${request.requestNo}`}
														>
															<Pencil className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 text-muted-foreground hover:text-destructive"
															onClick={() => setDeleteRequest(request)}
															aria-label={`Delete ${request.requestNo}`}
														>
															<Trash2 className="h-4 w-4" />
														</Button>
													</div>
												</TableCell>
											</TableRow>
										))
									) : (
										<TableRow className="hover:bg-transparent">
											<TableCell
												colSpan={14}
												className="h-32 text-center text-muted-foreground/60"
											>
												No recruitment requests found.
											</TableCell>
										</TableRow>
									)}
								</TableBody>
							</Table>
						</div>
					</CardContent>
				</Card>

				<Dialog
					open={!!selectedRequest}
					onOpenChange={(open) => !open && setSelectedRequest(null)}
				>
					<DialogContent className="w-[95vw] sm:w-[90vw] md:min-w-[80%] max-w-5xl max-h-[90vh] overflow-hidden border-border bg-card p-4 sm:p-6">
						<DialogHeader>
							<DialogTitle className="text-lg font-semibold">
								Recruitment request details
							</DialogTitle>
						</DialogHeader>

						{selectedRequest && (
							<div className="max-h-[65vh] sm:max-h-[70vh] space-y-6 overflow-y-auto pr-1 text-sm">
								<section className="space-y-3 rounded-2xl border border-border bg-muted/40 p-4">
									<SectionHeading step="G" title="Commercial approval gate" />
									<div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail
											label="Gate 1 — Quotation ref."
											value={selectedRequest.gate1QuotationRef}
										/>
										<Detail
											label="Gate 2 — Client approval date"
											value={selectedRequest.gate2ClientApprovalDate ?? "—"}
										/>
									</div>
									{selectedRequest.triggerType === "Trigger B" &&
										!selectedRequest.gate2ClientApprovalDate && (
											<div className="flex items-start gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground">
												<AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
												<span>
													Gate 2 not confirmed — mobilization will be blocked
													until validated.
												</span>
											</div>
										)}
								</section>

								<section className="space-y-3">
									<SectionHeading step="A" title="Trigger & recruitment type" />
									<div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail
											label="Trigger type"
											value={selectedRequest.triggerType}
										/>
										<Detail
											label="Recruitment type"
											value={
												<Badge
													value={selectedRequest.recruitmentType}
													variant="outline"
												/>
											}
										/>
										<Detail
											label="Mobilization path"
											value={selectedRequest.mobilizationPath}
										/>
									</div>
								</section>

								<div className="h-px bg-border" />

								<section className="space-y-3">
									<SectionHeading
										step="B"
										title="Manpower requirement details"
									/>
									<div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
										<Detail
											label="Client name"
											value={selectedRequest.clientName}
										/>
										<Detail
											label="Project / site"
											value={selectedRequest.projectSite}
										/>
										<Detail
											label="Contract ref. no"
											value={selectedRequest.contractRefNo || "—"}
										/>
										<Detail
											label="Job category / trade"
											value={selectedRequest.jobCategory}
										/>
										<Detail
											label="Quantity required"
											value={selectedRequest.quantityRequired}
										/>
										<Detail
											label="Required start date"
											value={selectedRequest.requiredStartDate}
										/>
										<Detail
											label="Rate (QAR)"
											value={selectedRequest.ratePerHour || "—"}
										/>
										<Detail
											label="Cost responsibility"
											value={selectedRequest.costResponsibility}
										/>
										<Detail
											label="Accommodation arrangement"
											value={selectedRequest.accommodationArrangement}
										/>
									</div>
									{selectedRequest.specialRequirements && (
										<Detail
											label="Special requirements / notes"
											value={selectedRequest.specialRequirements}
										/>
									)}
								</section>

								<div className="h-px bg-border" />
								<section className="space-y-3">
									<SectionHeading step="C" title="Overseas readiness" />
									<div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail
											label="Visa quota status"
											value={selectedRequest.visaQuotaStatus ?? "—"}
										/>
										<Detail
											label="Attestation required?"
											value={selectedRequest.attestationRequired ?? "—"}
										/>
										<Detail
											label="Sourcing agency"
											value={selectedRequest.sourcingAgency ?? "—"}
										/>
									</div>
								</section>

								<div className="h-px bg-border" />

								<section className="space-y-3">
									<SectionHeading step="D" title="Approval & authorization" />
									<div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail
											label="Raised by"
											value={selectedRequest.raisedBy}
										/>
										<Detail
											label="Authorized by"
											value={selectedRequest.authorizedBy}
										/>
										<Detail
											label="Requirement date"
											value={selectedRequest.requirementDate}
										/>
										<Detail
											label="Status"
											value={
												<Badge
													value={selectedRequest.status}
													variant="status"
												/>
											}
										/>
									</div>
								</section>
							</div>
						)}
					</DialogContent>
				</Dialog>

				<AlertDialog
					open={!!deleteRequest}
					onOpenChange={(open) => !open && setDeleteRequest(null)}
				>
					<AlertDialogContent className="w-[95vw] sm:w-auto border-border bg-card">
						<AlertDialogHeader>
							<AlertDialogTitle>Delete recruitment request?</AlertDialogTitle>
							<AlertDialogDescription>
								This will permanently remove request{" "}
								<span className="font-medium text-foreground">
									{deleteRequest?.requestNo}
								</span>{" "}
								for {deleteRequest?.clientName}. This action cannot be undone.
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:gap-0">
							<AlertDialogCancel className="w-full sm:w-auto">
								Cancel
							</AlertDialogCancel>
							<AlertDialogAction
								onClick={handleConfirmDelete}
								className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90"
							>
								Delete
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</div>
		</div>
	);
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div className="min-w-0">
			<p className="text-muted-foreground/60 text-xs uppercase tracking-wide">
				{label}
			</p>
			<p className="font-medium text-foreground mt-0.5 wrap-break-word">
				{value}
			</p>
		</div>
	);
}

type RecruitmentFormDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (data: RecruitmentFormValues) => void;
	onSaveDraft?: (data: Partial<RecruitmentFormValues>) => void;
	defaultValues?: Partial<RecruitmentFormValues>;
	title: string;
	submitLabel: string;
};

const defaultAddValues: RecruitmentFormValues = {
	gate1QuotationRef: "",
	gate2ClientApprovalDate: null,
	triggerType: "Trigger A",
	recruitmentType: "Local",
	mobilizationPath: "Direct",
	clientName: "",
	projectSite: "",
	contractRefNo: "",
	jobCategory: "",
	quantityRequired: 1,
	requiredStartDate: undefined as unknown as Date,
	ratePerHour: "",
	costResponsibility: "Company Borne",
	accommodationArrangement: "Company Camp",
	specialRequirements: "",
	visaQuotaStatus: undefined,
	attestationRequired: undefined,
	sourcingAgency: "",
	raisedBy: "",
	authorizedBy: "",
	requirementDate: new Date(),
	status: "Draft",
};

export function RecruitmentFormDialog({
	open,
	onOpenChange,
	onSubmit,
	onSaveDraft,
	defaultValues,
	title,
	submitLabel,
}: RecruitmentFormDialogProps) {
	const form = useForm<RecruitmentFormValues>({
		resolver: zodResolver(recruitmentSchema),
		defaultValues: { ...defaultAddValues, ...defaultValues },
	});

	const triggerType = form.watch("triggerType");
	const gate2Date = form.watch("gate2ClientApprovalDate");

	const handleSubmit = (values: RecruitmentFormValues) => {
		onSubmit(values);
		form.reset();
		onOpenChange(false);
	};

	const handleSaveDraft = () => {
		if (!onSaveDraft) return;
		const values = form.getValues();
		onSaveDraft({ ...values, status: "Draft" });
		form.reset();
		onOpenChange(false);
	};

	const fieldClass = "h-10 border-border bg-muted";
	const labelClass =
		"text-xs font-medium uppercase tracking-wide text-muted-foreground";

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="w-[95vw] sm:w-[90vw]  md:min-w-[80%] max-w-5xl max-h-[90vh] gap-0 border-border p-0 bg-card overflow-hidden">
				<DialogHeader className="border-b border-border px-4 sm:px-6 py-4">
					<DialogTitle className="text-lg font-semibold tracking-tight">
						{title}
					</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(handleSubmit)}
						className="flex flex-col"
					>
						<div className="max-h-[60vh] sm:max-h-[70vh] space-y-8 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6">
							<section className="space-y-4 rounded-2xl border border-border bg-muted/40 p-4">
								<div>
									<h3 className="text-sm font-semibold text-foreground">
										Commercial approval gate validation
									</h3>
									<p className="text-xs text-muted-foreground">
										Requirement cannot be activated without Gate 1 (company
										quotation) and Gate 2 (client approval) confirmation.
										Required for Trigger B.
									</p>
								</div>

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<FormField
										control={form.control}
										name="gate1QuotationRef"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Gate 1 — company quotation ref. no *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="e.g. MF/QT/2026/041"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="gate2ClientApprovalDate"
										render={({ field }) => (
											<FormItem className="flex flex-col">
												<FormLabel className={labelClass}>
													Gate 2 — client approval confirmation date
												</FormLabel>
												<Popover>
													<PopoverTrigger asChild>
														<FormControl>
															<Button
																type="button"
																variant="outline"
																className={`justify-start font-normal ${fieldClass}`}
															>
																<CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
																<span className="truncate">
																	{field.value
																		? format(field.value, "dd/MM/yyyy")
																		: "Leave blank for Trigger A"}
																</span>
															</Button>
														</FormControl>
													</PopoverTrigger>
													<PopoverContent className="w-auto p-0">
														<Calendar
															mode="single"
															selected={field.value ?? undefined}
															onSelect={field.onChange}
														/>
													</PopoverContent>
												</Popover>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								{triggerType === "Trigger B" && !gate2Date && (
									<div className="flex items-start gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground">
										<AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
										<span>
											Gate 2 not confirmed — mobilization will be blocked until
											validated.
										</span>
									</div>
								)}
							</section>

							{/* Section A — trigger & recruitment type */}
							<section className="space-y-4">
								<SectionHeading step="A" title="Trigger & recruitment type" />

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="triggerType"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Trigger type *
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Trigger A">
															Trigger A — Proactive planning
														</SelectItem>
														<SelectItem value="Trigger B">
															Trigger B — Client confirmed
														</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="recruitmentType"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Recruitment type *
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Local">Local</SelectItem>
														<SelectItem value="Overseas">Overseas</SelectItem>
														<SelectItem value="Redeployment">
															Redeployment
														</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="mobilizationPath"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Mobilization path *
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Direct">
															Direct mobilization
														</SelectItem>
														<SelectItem value="Phased">
															Phased mobilization
														</SelectItem>
														<SelectItem value="Standby Pool">
															Standby pool
														</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</section>

							<div className="h-px bg-muted" />

							{/* Section B — manpower requirement details */}
							<section className="space-y-4">
								<SectionHeading step="B" title="Manpower requirement details" />

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="clientName"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Client name *
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue placeholder="Select client" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														{clients.map((client) => (
															<SelectItem key={client} value={client}>
																{client}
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
										name="projectSite"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Project / site *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="e.g. PWA DS140-P04"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="contractRefNo"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Contract ref. no
												</FormLabel>
												<FormControl>
													<Input
														placeholder="e.g. QDSBG/PWA/MPC/MTC/2025/0002"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="jobCategory"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Job category / trade *
												</FormLabel>
												<FormControl>
													<Input
														placeholder="e.g. Rigger, Helper, Mason"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="quantityRequired"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Quantity required *
												</FormLabel>
												<FormControl>
													<Input
														type="number"
														min={1}
														placeholder="No. of workers"
														className={fieldClass}
														{...field}
														onChange={(e) =>
															field.onChange(Number(e.target.value))
														}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="requiredStartDate"
										render={({ field }) => (
											<FormItem className="flex flex-col">
												<FormLabel className={labelClass}>
													Required start date *
												</FormLabel>
												<Popover>
													<PopoverTrigger asChild>
														<FormControl>
															<Button
																type="button"
																variant="outline"
																className={`justify-start font-normal ${fieldClass}`}
															>
																<CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
																<span className="truncate">
																	{field.value
																		? format(field.value, "dd/MM/yyyy")
																		: "Select date"}
																</span>
															</Button>
														</FormControl>
													</PopoverTrigger>
													<PopoverContent className="w-auto p-0">
														<Calendar
															mode="single"
															selected={field.value}
															onSelect={field.onChange}
														/>
													</PopoverContent>
												</Popover>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="ratePerHour"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Rate per hour / monthly (QAR)
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Billing rate"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="costResponsibility"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Cost responsibility
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Company Borne">
															Company borne
														</SelectItem>
														<SelectItem value="Client Borne">
															Client borne
														</SelectItem>
														<SelectItem value="Shared">Shared</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="accommodationArrangement"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Accommodation arrangement
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Company Camp">
															Company camp
														</SelectItem>
														<SelectItem value="Client Provided">
															Client provided
														</SelectItem>
														<SelectItem value="Self Arranged">
															Self arranged
														</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								<FormField
									control={form.control}
									name="specialRequirements"
									render={({ field }) => (
										<FormItem>
											<FormLabel className={labelClass}>
												Special requirements / notes
											</FormLabel>
											<FormControl>
												<Textarea
													placeholder="Client-specific requirements, certifications, PPE, etc."
													className="min-h-24 border-border bg-muted"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</section>

							{/* Section C — overseas readiness */}
							<div className="h-px bg-muted" />
							<section className="space-y-4">
								<SectionHeading step="C" title="Overseas readiness" />

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="visaQuotaStatus"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Visa quota status
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue placeholder="Available" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Available">Available</SelectItem>
														<SelectItem value="Not Available">
															Not available
														</SelectItem>
														<SelectItem value="Pending">Pending</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="attestationRequired"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Attestation required?
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue placeholder="Yes" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Yes">Yes</SelectItem>
														<SelectItem value="No">No</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="sourcingAgency"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Sourcing agency
												</FormLabel>
												<FormControl>
													<Input
														placeholder="Agency name or in-house"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</section>

							<div className="h-px bg-muted" />

							{/* Section D — approval & authorization */}
							<section className="space-y-4">
								<SectionHeading step="D" title="Approval & authorization" />

								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
									<FormField
										control={form.control}
										name="raisedBy"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>Raised by</FormLabel>
												<FormControl>
													<Input
														placeholder="Name / dept (auto-filled)"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="authorizedBy"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Authorized by (operations head) *
												</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className={`${fieldClass} w-full`}>
															<SelectValue placeholder="Select" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														{authorizers.map((name) => (
															<SelectItem key={name} value={name}>
																{name}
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
										name="requirementDate"
										render={({ field }) => (
											<FormItem className="flex flex-col">
												<FormLabel className={labelClass}>
													Requirement date
												</FormLabel>
												<Popover>
													<PopoverTrigger asChild>
														<FormControl>
															<Button
																type="button"
																variant="outline"
																className={`justify-start font-normal ${fieldClass}`}
															>
																<CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
																<span className="truncate">
																	{field.value
																		? format(field.value, "dd/MM/yyyy")
																		: "Auto: today's date"}
																</span>
															</Button>
														</FormControl>
													</PopoverTrigger>
													<PopoverContent className="w-auto p-0">
														<Calendar
															mode="single"
															selected={field.value}
															onSelect={field.onChange}
														/>
													</PopoverContent>
												</Popover>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								<FormField
									control={form.control}
									name="status"
									render={({ field }) => (
										<FormItem>
											<FormLabel className={labelClass}>Status</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
											>
												<FormControl>
													<SelectTrigger className={`${fieldClass} w-full`}>
														<SelectValue />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="Draft">Draft</SelectItem>
													<SelectItem value="Pending Approval">
														Pending approval
													</SelectItem>
													<SelectItem value="Approved">Approved</SelectItem>
													<SelectItem value="Recruitment Started">
														Recruitment started
													</SelectItem>
													<SelectItem value="Closed">Closed</SelectItem>
													<SelectItem value="Cancelled">Cancelled</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</section>
						</div>

						<DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:gap-2 sm:justify-end border-t border-border px-4 sm:px-6 py-4">
							<Button
								type="button"
								variant="outline"
								className="w-full sm:w-auto border-border"
								onClick={() => {
									form.reset();
									onOpenChange(false);
								}}
							>
								Cancel
							</Button>

							{onSaveDraft && (
								<Button
									type="button"
									variant="outline"
									className="w-full sm:w-auto border-border"
									onClick={handleSaveDraft}
								>
									Save Draft
								</Button>
							)}

							<Button
								type="submit"
								disabled={form.formState.isSubmitting}
								className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
							>
								{submitLabel}
							</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
}

export function AddRecruitmentDialog({
	open,
	onOpenChange,
	onSubmit,
	onSaveDraft,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (data: RecruitmentFormValues) => void;
	onSaveDraft?: (data: Partial<RecruitmentFormValues>) => void;
}) {
	return (
		<RecruitmentFormDialog
			open={open}
			onOpenChange={onOpenChange}
			onSubmit={onSubmit}
			onSaveDraft={onSaveDraft}
			title="New manpower requirement — recruitment initiation"
			submitLabel="Submit requirement"
		/>
	);
}

function SectionHeading({ step, title }: { step: string; title: string }) {
	return (
		<div className="flex items-center gap-2.5">
			<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border text-[10px] font-medium text-muted-foreground">
				{step}
			</span>
			<h3 className="text-sm font-semibold text-foreground">{title}</h3>
		</div>
	);
}

export default RecruitmentPage;