import {
	Download,
	RefreshCw,
	Search,
} from "lucide-react";

import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type AuditRole = "Ops Head" | "HR Officer" | "Finance" | "System";

interface AuditLogEntry {
	id: string;
	timestamp: string;
	user: string;
	role: AuditRole;
	action: string;
	entity: string;
	details: string;
}

const auditLogEntries: AuditLogEntry[] = [
	{
		id: "1",
		timestamp: "2024-07-13T09:14:32",
		user: "Ahmed Al-Kuwari",
		role: "Ops Head",
		action: "Gate 2 approved",
		entity: "REQ-2024-041",
		details: "Steel fixers QAFCO — QTN-MF-2024-188",
	},
	{
		id: "2",
		timestamp: "2024-07-13T08:52:11",
		user: "Fatima Al-Sayed",
		role: "HR Officer",
		action: "Employee created",
		entity: "MF-2024-0351",
		details: "Md. Hasan — Rigger — Lusail",
	},
	{
		id: "3",
		timestamp: "2024-07-13T08:30:05",
		user: "System",
		role: "System",
		action: "Document expiry alert",
		entity: "MF-2024-0342",
		details: "Suresh Murugan visa expires 18 Jul 2024",
	},
	{
		id: "4",
		timestamp: "2024-07-12T17:44:18",
		user: "Ahmed Al-Kuwari",
		role: "Ops Head",
		action: "Gate 1 override",
		entity: "REQ-2024-039",
		details:
			"Management override — Electricians RAS Laffan · Reason: Urgent client request",
	},
	{
		id: "5",
		timestamp: "2024-07-12T16:20:44",
		user: "Nasser Al-Hamad",
		role: "Finance",
		action: "Invoice generated",
		entity: "INV-2024-0120",
		details: "Msheireb Prop · QAR 143,000 · Jun 2024",
	},
	{
		id: "6",
		timestamp: "2024-07-12T14:05:22",
		user: "Fatima Al-Sayed",
		role: "HR Officer",
		action: "Leave approved",
		entity: "MF-2024-0289",
		details: "Bikash Tamang · Annual 14 days · 20 Jul",
	},
	{
		id: "7",
		timestamp: "2024-07-12T11:31:09",
		user: "System",
		role: "System",
		action: "WPS CSV generated",
		entity: "WPS-JUL-2024",
		details: "1,198 employees · CBQ submission",
	},
];

const roleBadgeClass: Record<AuditRole, string> = {
	"Ops Head": "bg-foreground/[0.06] text-foreground",
	"HR Officer": "bg-foreground/[0.06] text-foreground",
	Finance: "bg-foreground/[0.06] text-foreground",
	System: "bg-foreground/[0.06] text-muted-foreground",
};

const COLUMN_WIDTH = {
	timestamp: "w-[190px]",
	user: "w-[170px]",
	role: "w-[120px]",
	action: "w-[190px]",
	entity: "w-[150px]",
	details: "w-[380px]",
} as const;

function formatTimestamp(iso: string) {
	const [date, time] = iso.split("T");
	return { date, time: time?.slice(0, 8) ?? "" };
}

interface AuditTrailPageProps {
	entries?: AuditLogEntry[];
	highlightedEntryId?: string;
	gateLabel?: string;
	hasUnreadNotifications?: boolean;
	onExport?: () => void;
	onRefresh?: () => void;
	onNewRequirement?: () => void;
	onSearchChange?: (value: string) => void;
}

export function AuditTrailPage({
	entries = auditLogEntries,
	highlightedEntryId,
	onExport,
	onRefresh,
	onSearchChange,
}: AuditTrailPageProps) {
	const [query, setQuery] = useState("");

	const filteredEntries = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return entries;
		return entries.filter((entry) => {
			const { date, time } = formatTimestamp(entry.timestamp);
			return (
				entry.user.toLowerCase().includes(q) ||
				entry.role.toLowerCase().includes(q) ||
				entry.action.toLowerCase().includes(q) ||
				entry.entity.toLowerCase().includes(q) ||
				entry.details.toLowerCase().includes(q) ||
				date.includes(q) ||
				time.includes(q)
			);
		});
	}, [entries, query]);

	const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setQuery(value);
		onSearchChange?.(value);
	};

	return (
		<div className="min-h-screen w-full bg-background">
			<div className="mx-auto flex max-w-[1600px] flex-col gap-6 p-4 sm:p-6 lg:p-1">
				<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
					<div>
						<h1 className="text-xl font-semibold">Audit trail</h1>
						<p className="text-sm text-muted-foreground">
							Immutable log of all system actions
						</p>
					</div>

					<div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:flex-nowrap">
						<div className="relative order-1 w-full sm:w-72 lg:w-80">
							<Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								placeholder="Search employees, invoices, pages… (Ctrl+K)"
								className="pl-9"
								value={query}
								onChange={handleSearchChange}
							/>
						</div>

						<Button
							variant="outline"
							size="sm"
							onClick={onRefresh}
							className="order-5 gap-1.5 sm:order-4"
						>
							<RefreshCw className="size-3.5" strokeWidth={1.75} />
							Refresh
						</Button>
					</div>
				</div>

				{/* ── Audit trail card ────────────────────────────────────────── */}
				<Card className="w-full rounded-2xl border bg-muted/30 p-4 sm:p-6">
					<div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<h2 className="text-base font-semibold">Audit trail</h2>
						<Button
							variant="outline"
							size="sm"
							onClick={onExport}
							className="w-full gap-1.5 sm:w-auto"
						>
							<Download className="size-3.5" strokeWidth={1.75} />
							Export log
						</Button>
					</div>

					{/* Fixed-width table wrapped in a horizontal scroll area */}
					<div className="-mx-4 overflow-x-auto sm:mx-0 w-full">
						<Table className="w-max min-w-full table-fixed sm:w-full">
							<TableHeader>
								<TableRow className="hover:bg-transparent">
									<TableHead
										className={cn(
											COLUMN_WIDTH.timestamp,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										Timestamp
									</TableHead>
									<TableHead
										className={cn(
											COLUMN_WIDTH.user,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										User
									</TableHead>
									<TableHead
										className={cn(
											COLUMN_WIDTH.role,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										Role
									</TableHead>
									<TableHead
										className={cn(
											COLUMN_WIDTH.action,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										Action
									</TableHead>
									<TableHead
										className={cn(
											COLUMN_WIDTH.entity,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										Entity
									</TableHead>
									<TableHead
										className={cn(
											COLUMN_WIDTH.details,
											"text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
										)}
									>
										Details
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredEntries.length === 0 ? (
									<TableRow>
										<TableCell
											colSpan={6}
											className="py-8 text-center text-sm text-muted-foreground"
										>
											No matching audit entries found.
										</TableCell>
									</TableRow>
								) : (
									filteredEntries.map((entry) => {
										const { date, time } = formatTimestamp(entry.timestamp);
										const isHighlighted = entry.id === highlightedEntryId;
										return (
											<TableRow
												key={entry.id}
												className={cn(
													"border-border/70",
													isHighlighted &&
														"bg-foreground/4 hover:bg-foreground/4",
												)}
											>
												<TableCell
													className={cn(
														COLUMN_WIDTH.timestamp,
														"whitespace-nowrap font-mono text-sm",
													)}
												>
													{date} {time}
												</TableCell>
												<TableCell
													className={cn(
														COLUMN_WIDTH.user,
														"truncate text-sm font-medium",
													)}
												>
													{entry.user}
												</TableCell>
												<TableCell className={COLUMN_WIDTH.role}>
													<Badge
														variant="secondary"
														className={cn(
															"rounded-full border-0 font-normal",
															roleBadgeClass[entry.role],
														)}
													>
														{entry.role}
													</Badge>
												</TableCell>
												<TableCell
													className={cn(
														COLUMN_WIDTH.action,
														"whitespace-nowrap text-sm",
													)}
												>
													{entry.action}
												</TableCell>
												<TableCell
													className={cn(
														COLUMN_WIDTH.entity,
														"whitespace-nowrap font-mono text-sm",
													)}
												>
													{entry.entity}
												</TableCell>
												<TableCell
													className={cn(
														COLUMN_WIDTH.details,
														"truncate text-sm text-muted-foreground",
													)}
													title={entry.details}
												>
													{entry.details}
												</TableCell>
											</TableRow>
										);
									})
								)}
							</TableBody>
						</Table>
					</div>
				</Card>
			</div>
		</div>
	);
}

export default AuditTrailPage;