import { Download, Eye, Pen, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { useAppDispatch } from "@/store/store";
import { type WorkDataType, workerData } from "@/utils/workers.constant";
import AddWorker from "./AddWorker";
import DeleteWorker from "./DeleteWorker";
import EditWorker from "./EditWorker";
import {
	setAddWorkerVisibility,
	setDeleteWorkerVisibility,
	setEditWorkerVisibility,
	setViewWorkerVisibility,
} from "./store/worker-slice";
import ViewWorker from "./ViewWorker";

const statusStyles: Record<string, string> = {
	Approved: "bg-chart-4/15 text-chart-4",
	Pending: "bg-chart-2/15 text-chart-2",
	Rejected: "bg-destructive/15 text-destructive",
	Selected: "bg-secondary/15 text-secondary-foreground",
	"Offer Sent": "bg-accent/15 text-accent-foreground",
	"Offer Accepted": "bg-primary/15 text-primary-foreground",
	Joined: "bg-primary/15 text-primary-foreground",
};

const Worker = () => {
	const dispatch = useAppDispatch();
	const [selectedItem, setSelectedItem] = useState<WorkDataType | null>(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const onAddButtonClick = () => dispatch(setAddWorkerVisibility(true));
	const onViewButtonClick = () => dispatch(setViewWorkerVisibility(true));
	const onEditButtonClick = () => dispatch(setEditWorkerVisibility(true));
	const onDeleteButtonClick = () => dispatch(setDeleteWorkerVisibility(true));

	const filteredWorkers = useMemo(
		() =>
			workerData.filter((item) => {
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
		[searchTerm, statusFilter],
	);

	const summary = useMemo(
		() => ({
			total: workerData.length,
			approved: workerData.filter(
				(item) => item.professionalInfo.status === "Approved",
			).length,
			pending: workerData.filter(
				(item) => item.professionalInfo.status === "Pending",
			).length,
			rejected: workerData.filter(
				(item) => item.professionalInfo.status === "Rejected",
			).length,
		}),
		[],
	);

	return (
		<div className="space-y-6">
			<AddWorker />
			<ViewWorker item={selectedItem} />
			<DeleteWorker item={selectedItem} />
			<EditWorker item={selectedItem} />

			<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Workers</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">{summary.total}</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Total workforce tracked in the system.
					</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Approved</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">{summary.approved}</p>
					<p className="mt-2 text-sm text-muted-foreground">Workers ready for deployment.</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Pending</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">{summary.pending}</p>
					<p className="mt-2 text-sm text-muted-foreground">Candidates awaiting review.</p>
				</div>
				<div className="rounded-3xl border border-border bg-card/90 p-5 shadow-sm">
					<p className="text-sm font-medium text-muted-foreground">Rejected</p>
					<p className="mt-3 text-3xl font-semibold text-foreground">{summary.rejected}</p>
					<p className="mt-2 text-sm text-muted-foreground">Profiles removed from active sourcing.</p>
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
							<Button onClick={onAddButtonClick}>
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
						{filteredWorkers.length} of {workerData.length} workers shown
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
									<TableRow key={item.id} className="hover:bg-muted">
										<TableCell>{item.personalInfo.firstName}</TableCell>
										<TableCell>{item.personalInfo.lastName}</TableCell>
										<TableCell className="text-muted-foreground">
											{item.personalInfo.email}
										</TableCell>
										<TableCell className="text-muted-foreground">
											{item.personalInfo.phoneNumber}
										</TableCell>
										<TableCell className="text-muted-foreground">
											{item.professionalInfo.skills[0]}
										</TableCell>
										<TableCell>{item.professionalInfo.experience}</TableCell>
										<TableCell>
											<span
												className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
												statusStyles[item.professionalInfo.status] ?? "bg-muted/50 text-muted-foreground"
												}`}
											>
												{item.professionalInfo.status}
											</span>
										</TableCell>
										<TableCell className="sticky right-0 bg-background" onClick={(e) => e.stopPropagation()}>
											<div className="flex items-center justify-end gap-1">
												<Button
													variant="ghost"
												size="icon"
												className="h-8 w-8 text-muted-foreground hover:text-foreground"
												onClick={() => {
													setSelectedItem(item);
													onViewButtonClick();
												}}
											>
												<Eye />
											</Button>
											<Button
													variant="ghost"
												size="icon"
												className="h-8 w-8 text-muted-foreground hover:text-foreground"
												onClick={() => {
													setSelectedItem(item);
													onEditButtonClick();
												}}
											>
												<Pen />
											</Button>
											<Button
													variant="ghost"
												size="icon"
												className="h-8 w-8 text-muted-foreground hover:text-destructive"
												onClick={() => {
													setSelectedItem(item);
													onDeleteButtonClick();
												}}
											>
												<Trash2 className="h-4 w-4" />
											</Button>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</CardContent>
			</Card>
		</div>		);
}

export default Worker;