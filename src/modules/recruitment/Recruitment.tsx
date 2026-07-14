import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Card,
	CardAction,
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
import { cn } from "@/lib/utils";
import { recruitmentData } from "@/utils/recruitment.constant";

export const recruitmentSchema = z.object({
	title: z.string().min(2),
	clientName: z.string().min(1),
	projectName: z.string().min(2),
	jobCategory: z.string().min(2),
	department: z.string().min(2),
	numberRequired: z.number().min(1),
	recruitmentType: z.enum(["Local", "Overseas", "Redeployment"]),
	priority: z.enum(["Critical", "High", "Medium", "Low"]),
	expectedJoiningDate: z.date(),
	requestedBy: z.string().min(2),
	status: z.enum([
		"Draft",
		"Pending Approval",
		"Approved",
		"Recruitment Started",
		"Closed",
		"Cancelled",
	]),
});

export type RecruitmentFormValues = z.infer<typeof recruitmentSchema>;

type RecruitmentRequest = (typeof recruitmentData)[number];

function parseDateString(value: string): Date {
	const parts = value.split("/");
	if (parts.length === 3) {
		const [day, month, year] = parts.map(Number);
		const parsed = new Date(year, month - 1, day);
		if (!Number.isNaN(parsed.getTime())) return parsed;
	}
	const fallback = new Date(value);
	return Number.isNaN(fallback.getTime()) ? new Date() : fallback;
}

function mapRequestToFormValues(
	request: RecruitmentRequest,
): RecruitmentFormValues {
	return {
		title: request.title,
		clientName: request.client,
		projectName: request.project,
		jobCategory: request.jobCategory,
		department: request.department,
		numberRequired: request.numberRequired,
		recruitmentType:
			request.recruitmentType as RecruitmentFormValues["recruitmentType"],
		priority: request.priority as RecruitmentFormValues["priority"],
		expectedJoiningDate: parseDateString(request.expectedJoiningDate),
		requestedBy: request.requestedBy,
		status: request.status as RecruitmentFormValues["status"],
	};
}

const clients = [
	"Acme Technologies",
	"Global Manufacturing Ltd.",
	"Nova Solutions",
	"TechVision Inc.",
	"FinEdge Bank",
];

const priorityBadge: Record<string, string> = {
	Critical:
		"bg-neutral-900 text-neutral-50 border-neutral-900 dark:bg-neutral-50 dark:text-neutral-900 dark:border-neutral-50",
	High: "bg-neutral-700 text-neutral-50 border-neutral-700 dark:bg-neutral-300 dark:text-neutral-900 dark:border-neutral-300",
	Medium:
		"bg-neutral-200 text-neutral-800 border-neutral-300 dark:bg-neutral-700 dark:text-neutral-100 dark:border-neutral-600",
	Low: "bg-transparent text-neutral-500 border-neutral-300 dark:text-neutral-400 dark:border-neutral-700",
};

const statusBadge: Record<string, string> = {
	Draft:
		"bg-transparent text-neutral-500 border-dashed border-neutral-300 dark:text-neutral-400 dark:border-neutral-700",
	"Pending Approval":
		"bg-neutral-100 text-neutral-700 border-neutral-300 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-600",
	Approved:
		"bg-neutral-200 text-neutral-900 border-neutral-400 dark:bg-neutral-700 dark:text-neutral-50 dark:border-neutral-500",
	"Recruitment Started":
		"bg-neutral-800 text-neutral-50 border-neutral-800 dark:bg-neutral-200 dark:text-neutral-900 dark:border-neutral-200",
	Closed:
		"bg-neutral-900 text-neutral-50 border-neutral-900 dark:bg-neutral-50 dark:text-neutral-900 dark:border-neutral-50",
	Cancelled:
		"bg-transparent text-neutral-400 border-neutral-200 line-through dark:text-neutral-600 dark:border-neutral-800",
};

function Badge({
	value,
	variant,
}: {
	value: string;
	variant: "priority" | "status" | "outline";
}) {
	const styles =
		variant === "priority"
			? priorityBadge[value]
			: variant === "status"
				? statusBadge[value]
				: "bg-transparent text-neutral-600 border-neutral-300 dark:text-neutral-400 dark:border-neutral-700";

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
	const [recruitmentType, setRecruitmentType] = useState("all");
	const [status, setStatus] = useState("all");
	const [priority, setPriority] = useState("all");
	const [gate, setGate] = useState("all");
	const [open, setOpen] = useState(false);

	const [requests, setRequests] =
		useState<RecruitmentRequest[]>(recruitmentData);

	const [selectedRequest, setSelectedRequest] =
		useState<RecruitmentRequest | null>(null);

	const [editRequest, setEditRequest] = useState<RecruitmentRequest | null>(
		null,
	);

	const [deleteRequest, setDeleteRequest] = useState<RecruitmentRequest | null>(
		null,
	);

	const handleAddRecruitment = (data: RecruitmentFormValues) => {
		console.log(data);

		// API call

		setOpen(false);
	};

	const handleEditSubmit = (data: RecruitmentFormValues) => {
		if (!editRequest) return;

		setRequests((prev) =>
			prev.map((item) =>
				item.requestNo === editRequest.requestNo
					? {
							...item,
							title: data.title,
							client: data.clientName,
							project: data.projectName,
							jobCategory: data.jobCategory,
							department: data.department,
							numberRequired: data.numberRequired,
							recruitmentType: data.recruitmentType,
							priority: data.priority,
							expectedJoiningDate: format(
								data.expectedJoiningDate,
								"dd/MM/yyyy",
							),
							requestedBy: data.requestedBy,
							status: data.status,
						}
					: item,
			),
		);

		// API call (update)

		setEditRequest(null);
	};

	const handleConfirmDelete = () => {
		if (!deleteRequest) return;

		setRequests((prev) =>
			prev.filter((item) => item.requestNo !== deleteRequest.requestNo),
		);

		// API call (delete)

		setDeleteRequest(null);
	};

	const filteredRecruitments = useMemo(() => {
		return requests.filter((item) => {
			const searchText = search.toLowerCase();

			const matchesSearch =
				item.requestNo.toLowerCase().includes(searchText) ||
				item.title.toLowerCase().includes(searchText) ||
				item.client.toLowerCase().includes(searchText) ||
				item.project.toLowerCase().includes(searchText) ||
				item.department.toLowerCase().includes(searchText) ||
				item.jobCategory.toLowerCase().includes(searchText) ||
				item.requestedBy.toLowerCase().includes(searchText);

			const matchesType =
				recruitmentType === "all" || item.recruitmentType === recruitmentType;

			const matchesStatus = status === "all" || item.status === status;

			const matchesPriority = priority === "all" || item.priority === priority;
			const matchesGate = gate === "all" || item.gate === gate;

			return (
				matchesSearch &&
				matchesType &&
				matchesStatus &&
				matchesPriority &&
				matchesGate
			);
		});
	}, [requests, search, recruitmentType, status, priority, gate]);

	return (
		<div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 transition-colors duration-200">
			<div className="mx-auto max-w-350 p-6">
				<AddRecruitmentDialog
					open={open}
					onOpenChange={setOpen}
					onSubmit={handleAddRecruitment}
				/>

				{editRequest && (
					<RecruitmentFormDialog
						open={!!editRequest}
						onOpenChange={(open) => !open && setEditRequest(null)}
						onSubmit={handleEditSubmit}
						defaultValues={mapRequestToFormValues(editRequest)}
						title="Edit recruitment request"
						submitLabel="Save changes"
					/>
				)}

				<Card className="border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
					<CardHeader className="border-b border-neutral-200 dark:border-neutral-800 pb-4">
						<div className="flex items-center gap-3">
							<CardTitle className="text-xl font-semibold tracking-tight">
								Recruitment
							</CardTitle>
							<span className="rounded-full border border-neutral-300 dark:border-neutral-700 px-2 py-0.5 text-xs text-neutral-500 dark:text-neutral-400">
								{filteredRecruitments.length} requests
							</span>
						</div>
						<CardDescription>Handle client requests quickly and efficiently</CardDescription>
						<CardAction className="flex items-center gap-2">
							<Button
								onClick={() => setOpen(true)}
								className="bg-neutral-900 text-neutral-50 hover:bg-neutral-700 dark:bg-neutral-50 dark:text-neutral-900 dark:hover:bg-neutral-200"
							>
								<Plus className="mr-2 h-4 w-4" />
								Add recruitment request
							</Button>
							<Button>Export</Button>
						</CardAction>
					</CardHeader>

					<CardContent className="space-y-4 pt-1">
						<div className="flex flex-wrap gap-2">
							<div className="relative flex-1 min-w-55">
								<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
								<Input
									placeholder="Search requests..."
									className="pl-9 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-neutral-400"
									value={search}
									onChange={(e) => setSearch(e.target.value)}
								/>
							</div>

							<Select
								defaultValue="all"
								value={recruitmentType}
								onValueChange={setRecruitmentType}
							>
								<SelectTrigger className="w-45 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
									<SelectValue placeholder="Type" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All type</SelectItem>
									<SelectItem value="Local">Local</SelectItem>
									<SelectItem value="Overseas">Overseas</SelectItem>
									<SelectItem value="Redeployment">Redeployment</SelectItem>
								</SelectContent>
							</Select>

							<Select
								defaultValue="all"
								value={status}
								onValueChange={setStatus}
							>
								<SelectTrigger className="w-45 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
									<SelectValue placeholder="Status" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All status</SelectItem>
									<SelectItem value="Approved">Approved</SelectItem>
									<SelectItem value="Recruitment Started">
										Recruitment started
									</SelectItem>
									<SelectItem value="Draft">Draft</SelectItem>
									<SelectItem value="Pending Approval">
										Pending approval
									</SelectItem>
									<SelectItem value="Closed">Closed</SelectItem>
									<SelectItem value="Cancelled">Cancelled</SelectItem>
								</SelectContent>
							</Select>

							<Select value={priority} onValueChange={setPriority}>
								<SelectTrigger className="w-40 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
									<SelectValue placeholder="Priority" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All priority</SelectItem>
									<SelectItem value="Critical">Critical</SelectItem>
									<SelectItem value="High">High</SelectItem>
									<SelectItem value="Medium">Medium</SelectItem>
									<SelectItem value="Low">Low</SelectItem>
								</SelectContent>
							</Select>

							<Select value={gate} onValueChange={setGate}>
								<SelectTrigger className="w-40 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
									<SelectValue placeholder="Gate" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All gates</SelectItem>
									<SelectItem value="Gate 1">Gate 1</SelectItem>
									<SelectItem value="Gate 2">Gate 2</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
							<Table>
								<TableHeader className="sticky top-0 z-10 bg-background">
									<TableRow className="hover:bg-transparent border-neutral-200 dark:border-neutral-800">
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Request no
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Title
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Client
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Project
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Job category
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Department
										</TableHead>
										<TableHead className="text-center text-neutral-500 dark:text-neutral-400 font-medium">
											Required
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Type
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Gate
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Priority
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Expected joining
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Requested by
										</TableHead>
										<TableHead className="text-neutral-500 dark:text-neutral-400 font-medium">
											Status
										</TableHead>
										<TableHead className="sticky right-0 bg-background text-right text-neutral-500 dark:text-neutral-400 font-medium">
											Actions
										</TableHead>
									</TableRow>
								</TableHeader>

								<TableBody>
									{filteredRecruitments.length > 0 ? (
										filteredRecruitments.map((request) => (
											<TableRow
												key={request.requestNo}
												className="cursor-pointer border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/60"

											>
												<TableCell className="font-medium text-neutral-900 dark:text-neutral-50">
													{request.requestNo}
												</TableCell>
												<TableCell>{request.title}</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.client}
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.project}
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.jobCategory}
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.department}
												</TableCell>
												<TableCell className="text-center tabular-nums">
													{request.numberRequired}
												</TableCell>
												<TableCell>
													<Badge
														value={request.recruitmentType}
														variant="outline"
													/>
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.gate}
												</TableCell>
												<TableCell>
													<Badge value={request.priority} variant="priority" />
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400 tabular-nums">
													{request.expectedJoiningDate}
												</TableCell>
												<TableCell className="text-neutral-600 dark:text-neutral-400">
													{request.requestedBy}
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
															className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
															onClick={() => setSelectedRequest(request)}
															aria-label={`Edit ${request.requestNo}`}
														>
															<Eye className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
															onClick={() => setEditRequest(request)}
															aria-label={`Edit ${request.requestNo}`}
														>
															<Pencil className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 text-neutral-500 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-500"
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
												className="h-32 text-center text-neutral-400 dark:text-neutral-600"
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
					<DialogContent className="max-w-2xl border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
						<DialogHeader>
							<DialogTitle className="text-lg font-semibold">
								Recruitment request details
							</DialogTitle>
						</DialogHeader>

						{selectedRequest && (
							<div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
								<Detail label="Request no" value={selectedRequest.requestNo} />
								<Detail label="Title" value={selectedRequest.title} />
								<Detail label="Client" value={selectedRequest.client} />
								<Detail label="Project" value={selectedRequest.project} />
								<Detail
									label="Job category"
									value={selectedRequest.jobCategory}
								/>
								<Detail label="Department" value={selectedRequest.department} />
								<Detail
									label="Number required"
									value={selectedRequest.numberRequired}
								/>
								<Detail
									label="Recruitment type"
									value={selectedRequest.recruitmentType}
								/>
								<Detail
									label="Priority"
									value={
										<Badge
											value={selectedRequest.priority}
											variant="priority"
										/>
									}
								/>
								<Detail
									label="Expected joining"
									value={selectedRequest.expectedJoiningDate}
								/>
								<Detail
									label="Requested by"
									value={selectedRequest.requestedBy}
								/>
								<Detail
									label="Status"
									value={
										<Badge value={selectedRequest.status} variant="status" />
									}
								/>

								{selectedRequest.rejectionReason && (
									<div className="col-span-2 border-t border-neutral-200 dark:border-neutral-800 pt-4">
										<Detail
											label="Rejection reason"
											value={selectedRequest.rejectionReason}
										/>
									</div>
								)}
							</div>
						)}
					</DialogContent>
				</Dialog>

				{/* Delete confirmation dialog */}
				<Dialog
					open={!!deleteRequest}
					onOpenChange={(open) => !open && setDeleteRequest(null)}
				>
					<DialogContent className="max-w-md border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
						<DialogHeader>
							<DialogTitle className="text-lg font-semibold">
								Delete recruitment request
							</DialogTitle>
							<DialogDescription className="text-neutral-500 dark:text-neutral-400">
								Are you sure you want to delete request{" "}
								<span className="font-medium text-neutral-900 dark:text-neutral-50">
									{deleteRequest?.requestNo}
								</span>{" "}
								{deleteRequest?.title ? `(${deleteRequest.title})` : ""}? This
								action cannot be undone.
							</DialogDescription>
						</DialogHeader>

						<DialogFooter>
							<Button
								type="button"
								variant="outline"
								className="border-neutral-300 dark:border-neutral-700"
								onClick={() => setDeleteRequest(null)}
							>
								Cancel
							</Button>
							<Button
								type="button"
								onClick={handleConfirmDelete}
								className="bg-red-600 text-neutral-50 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500"
							>
								<Trash2 className="mr-2 h-4 w-4" />
								Delete
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
		</div>
	);
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div>
			<p className="text-neutral-400 dark:text-neutral-500 text-xs uppercase tracking-wide">
				{label}
			</p>
			<p className="font-medium text-neutral-900 dark:text-neutral-50 mt-0.5">
				{value}
			</p>
		</div>
	);
}

type RecruitmentFormDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (data: RecruitmentFormValues) => void;
	defaultValues?: Partial<RecruitmentFormValues>;
	title: string;
	submitLabel: string;
};

const defaultAddValues: RecruitmentFormValues = {
	title: "",
	clientName: "",
	projectName: "",
	jobCategory: "",
	department: "",
	numberRequired: 1,
	recruitmentType: "Local",
	priority: "Medium",
	expectedJoiningDate: undefined as unknown as Date,
	requestedBy: "",
	status: "Draft",
};

export function RecruitmentFormDialog({
	open,
	onOpenChange,
	onSubmit,
	defaultValues,
	title,
	submitLabel,
}: RecruitmentFormDialogProps) {
	const form = useForm<RecruitmentFormValues>({
		resolver: zodResolver(recruitmentSchema),
		defaultValues: { ...defaultAddValues, ...defaultValues },
	});

	const handleSubmit = (values: RecruitmentFormValues) => {
		onSubmit(values);
		form.reset();
		onOpenChange(false);
	};

	const fieldClass =
		"h-10 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950";
	const labelClass =
		"text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-500";

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-2xl gap-0 border-neutral-200 p-0 dark:border-neutral-800 bg-white dark:bg-neutral-900">
				<DialogHeader className="border-b border-neutral-200 dark:border-neutral-800 px-6 py-4">
					<DialogTitle className="text-lg font-semibold tracking-tight">
						{title}
					</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(handleSubmit)}
						className="flex flex-col"
					>
						<div className="max-h-[65vh] space-y-8 overflow-y-auto px-6 py-6">
							{/* Section 1 — role basics */}
							<section className="space-y-4">
								<SectionHeading step="1" title="Role details" />

								<div className="grid grid-cols-1 gap-4">
									<FormField
										control={form.control}
										name="title"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>Title</FormLabel>
												<FormControl>
													<Input
														placeholder="Senior frontend developer"
														className={fieldClass}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								<div className="grid grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="jobCategory"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Job category
												</FormLabel>
												<FormControl>
													<Input className={fieldClass} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="department"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>Department</FormLabel>
												<FormControl>
													<Input className={fieldClass} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</section>

							<div className="h-px bg-neutral-200 dark:bg-neutral-800" />

							{/* Section 2 — client and project */}
							<section className="space-y-4">
								<SectionHeading step="2" title="Client and project" />

								<div className="grid grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="clientName"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Client name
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
										name="projectName"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Project name
												</FormLabel>
												<FormControl>
													<Input className={fieldClass} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</section>

							<div className="h-px bg-neutral-200 dark:bg-neutral-800" />

							{/* Section 3 — sourcing parameters */}
							<section className="space-y-4">
								<SectionHeading step="3" title="Sourcing parameters" />

								<div className="grid grid-cols-3 gap-4">
									<FormField
										control={form.control}
										name="numberRequired"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Number required
												</FormLabel>
												<FormControl>
													<Input
														type="number"
														min={1}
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
										name="recruitmentType"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Recruitment type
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
										name="priority"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>Priority</FormLabel>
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
														<SelectItem value="Critical">Critical</SelectItem>
														<SelectItem value="High">High</SelectItem>
														<SelectItem value="Medium">Medium</SelectItem>
														<SelectItem value="Low">Low</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</section>

							<div className="h-px bg-neutral-200 dark:bg-neutral-800" />

							{/* Section 4 — schedule and ownership */}
							<section className="space-y-4">
								<SectionHeading step="4" title="Schedule and ownership" />

								<div className="grid grid-cols-3 gap-4">
									<FormField
										control={form.control}
										name="expectedJoiningDate"
										render={({ field }) => (
											<FormItem className="flex flex-col">
												<FormLabel className={labelClass}>
													Expected joining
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

									<FormField
										control={form.control}
										name="requestedBy"
										render={({ field }) => (
											<FormItem>
												<FormLabel className={labelClass}>
													Requested by
												</FormLabel>
												<FormControl>
													<Input className={fieldClass} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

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
								</div>
							</section>
						</div>

						<DialogFooter className="border-t border-neutral-200 dark:border-neutral-800 px-6 py-4">
							<Button
								type="button"
								variant="outline"
								className="border-neutral-300 dark:border-neutral-700"
								onClick={() => {
									form.reset();
									onOpenChange(false);
								}}
							>
								Cancel
							</Button>

							<Button
								type="submit"
								disabled={form.formState.isSubmitting}
								className="bg-neutral-900 text-neutral-50 hover:bg-neutral-700 dark:bg-neutral-50 dark:text-neutral-900 dark:hover:bg-neutral-200"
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

// Kept as a thin wrapper so existing imports of `AddRecruitmentDialog`
// elsewhere in the app keep working unchanged.
export function AddRecruitmentDialog({
	open,
	onOpenChange,
	onSubmit,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (data: RecruitmentFormValues) => void;
}) {
	return (
		<RecruitmentFormDialog
			open={open}
			onOpenChange={onOpenChange}
			onSubmit={onSubmit}
			title="Add recruitment request"
			submitLabel="Submit"
		/>
	);
}

function SectionHeading({ step, title }: { step: string; title: string }) {
	return (
		<div className="flex items-center gap-2.5">
			<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700 text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
				{step}
			</span>
			<h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
				{title}
			</h3>
		</div>
	);
}

export default RecruitmentPage;
