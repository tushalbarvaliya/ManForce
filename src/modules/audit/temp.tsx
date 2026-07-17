import {
    AlertTriangle,
    ChevronLeft,
    ChevronRight,
    Info,
    Search,
    ShieldAlert,
    ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const RAW_LOGS = [
	{
		id: "LOG-00891",
		ts: "2026-02-12T09:12:44",
		user: "Admin User",
		role: "System Admin",
		event: "Login",
		module: "System",
		record: "—",
		desc: "User login — successful",
		before: "—",
		after: "Session started",
		ip: "192.168.1.10",
		sev: "Info",
	},
	{
		id: "LOG-00890",
		ts: "2026-02-12T08:45:21",
		user: "Finance Officer",
		role: "Finance Manager",
		event: "Approval",
		module: "Billing",
		record: "Invoice 3440MFO-0226INV",
		desc: "Invoice approved for submission to client EF",
		before: "Status: Draft",
		after: "Status: Approved",
		ip: "192.168.1.22",
		sev: "Normal",
	},
	{
		id: "LOG-00889",
		ts: "2026-02-12T08:30:05",
		user: "HR Manager",
		role: "HR Manager",
		event: "Status Change",
		module: "Onboarding",
		record: "HR 15342 — Jean K. Lansang",
		desc: "Employee onboarding status updated",
		before: "In Progress",
		after: "Ready to Mobilize",
		ip: "192.168.1.15",
		sev: "Normal",
	},
	{
		id: "LOG-00888",
		ts: "2026-02-12T07:55:12",
		user: "Operations Head",
		role: "Ops Head",
		event: "Gate Override",
		module: "Mobilization",
		record: "HR NEW-002 — Soft Contract",
		desc: "Soft contract bypass — executive override. Reason: Urgent deployment required.",
		before: "Soft Contract: Not Signed",
		after: "Override: Approved by Ops Head",
		ip: "192.168.1.18",
		sev: "Critical",
	},
	{
		id: "LOG-00887",
		ts: "2026-02-12T07:30:00",
		user: "System (Auto)",
		role: "—",
		event: "Alert Triggered",
		module: "Alerts",
		record: "HR 15342 — QID",
		desc: "Automated alert triggered: QID expiry overdue (10-Jan-26)",
		before: "—",
		after: "ALT-2026-001 created",
		ip: "System",
		sev: "Critical",
	},
	{
		id: "LOG-00886",
		ts: "2026-02-12T06:00:00",
		user: "System (Backup)",
		role: "—",
		event: "Backup",
		module: "System",
		record: "Full DB",
		desc: "Scheduled daily backup completed — 03:00 AM. Size: 4.2 GB.",
		before: "—",
		after: "Backup successful",
		ip: "System",
		sev: "Info",
	},
	{
		id: "LOG-00885",
		ts: "2026-02-11T17:22:33",
		user: "Finance Officer",
		role: "Finance Manager",
		event: "Export",
		module: "Payroll",
		record: "WPS File — Jan 2026",
		desc: "WPS CSV file exported and downloaded. SIF_13145601_CBQ_20260201_0810.csv",
		before: "—",
		after: "File downloaded by Finance",
		ip: "192.168.1.22",
		sev: "Normal",
	},
	{
		id: "LOG-00884",
		ts: "2026-02-11T16:45:00",
		user: "PRO Officer",
		role: "PRO",
		event: "Data Update",
		module: "Doc Verify",
		record: "HR 3596 — QID",
		desc: "QID renewal initiated — document uploaded",
		before: "Status: Expired",
		after: "Status: In Process",
		ip: "192.168.1.30",
		sev: "High",
	},
	{
		id: "LOG-00883",
		ts: "2026-02-11T15:10:47",
		user: "Recruitment Officer",
		role: "Recruiter",
		event: "Record Created",
		module: "Recruitment",
		record: "CAND-4471 — Rohan D. Mehta",
		desc: "New candidate profile created from agency referral",
		before: "—",
		after: "Candidate added to pipeline",
		ip: "192.168.1.41",
		sev: "Info",
	},
	{
		id: "LOG-00882",
		ts: "2026-02-11T14:58:02",
		user: "HR Manager",
		role: "HR Manager",
		event: "Data Update",
		module: "Onboarding",
		record: "HR 15340 — Amara T. Osei",
		desc: "Visa sponsorship details updated",
		before: "Sponsor: Pending",
		after: "Sponsor: Confirmed",
		ip: "192.168.1.15",
		sev: "Normal",
	},
	{
		id: "LOG-00881",
		ts: "2026-02-11T14:20:19",
		user: "System (Auto)",
		role: "—",
		event: "Alert Triggered",
		module: "Alerts",
		record: "HR 12980 — Medical Insurance",
		desc: "Automated alert triggered: medical insurance expiring in 7 days",
		before: "—",
		after: "ALT-2026-000 created",
		ip: "System",
		sev: "High",
	},
	{
		id: "LOG-00880",
		ts: "2026-02-11T13:05:55",
		user: "Ops Coordinator",
		role: "Ops Staff",
		event: "Gate Override",
		module: "Mobilization",
		record: "HR 9021 — Medical Clearance",
		desc: "Mobilization gate bypassed pending medical result. Reason: client site deadline.",
		before: "Medical: Pending",
		after: "Override: Approved by Ops Coordinator",
		ip: "192.168.1.44",
		sev: "Critical",
	},
	{
		id: "LOG-00879",
		ts: "2026-02-11T11:40:10",
		user: "Finance Officer",
		role: "Finance Manager",
		event: "Payment",
		module: "Payroll",
		record: "Payrun — Jan 2026 Batch 2",
		desc: "Salary batch submitted to bank for disbursement",
		before: "Status: Prepared",
		after: "Status: Submitted",
		ip: "192.168.1.22",
		sev: "Normal",
	},
	{
		id: "LOG-00878",
		ts: "2026-02-11T10:12:38",
		user: "Admin User",
		role: "System Admin",
		event: "Permission Change",
		module: "User Management",
		record: "User: pro.officer2",
		desc: "Role permissions updated to include document verification module",
		before: "Role: PRO (Read-only)",
		after: "Role: PRO (Read/Write)",
		ip: "192.168.1.10",
		sev: "High",
	},
	{
		id: "LOG-00877",
		ts: "2026-02-11T09:33:04",
		user: "HR Manager",
		role: "HR Manager",
		event: "Status Change",
		module: "Offboarding",
		record: "HR 8842 — Michael R. Santos",
		desc: "Employee marked for repatriation",
		before: "Status: Active",
		after: "Status: Repatriation Initiated",
		ip: "192.168.1.15",
		sev: "Normal",
	},
	{
		id: "LOG-00876",
		ts: "2026-02-10T18:02:51",
		user: "System (Auto)",
		role: "—",
		event: "Alert Triggered",
		module: "Alerts",
		record: "HR 3596 — QID",
		desc: "Automated alert triggered: QID expired 32 days ago",
		before: "—",
		after: "ALT-2025-998 created",
		ip: "System",
		sev: "Critical",
	},
	{
		id: "LOG-00875",
		ts: "2026-02-10T16:47:29",
		user: "PRO Officer",
		role: "PRO",
		event: "Data Update",
		module: "Doc Verify",
		record: "HR 7710 — Passport",
		desc: "Passport copy uploaded for verification",
		before: "Status: Missing",
		after: "Status: Pending Review",
		ip: "192.168.1.30",
		sev: "Normal",
	},
	{
		id: "LOG-00874",
		ts: "2026-02-10T15:15:00",
		user: "System (Backup)",
		role: "—",
		event: "Backup",
		module: "System",
		record: "Full DB",
		desc: "Scheduled daily backup completed — 03:00 AM. Size: 4.1 GB.",
		before: "—",
		after: "Backup successful",
		ip: "System",
		sev: "Info",
	},
	{
		id: "LOG-00873",
		ts: "2026-02-10T14:28:16",
		user: "Finance Officer",
		role: "Finance Manager",
		event: "Approval",
		module: "Billing",
		record: "Invoice 3439MFO-0226INV",
		desc: "Invoice rejected — discrepancy in billed hours",
		before: "Status: Draft",
		after: "Status: Rejected",
		ip: "192.168.1.22",
		sev: "High",
	},
	{
		id: "LOG-00872",
		ts: "2026-02-10T13:01:47",
		user: "Ops Head",
		role: "Ops Head",
		event: "Gate Override",
		module: "Mobilization",
		record: "HR NEW-001 — Induction",
		desc: "Induction training bypass — executive override. Reason: client onboarding delay.",
		before: "Induction: Not Completed",
		after: "Override: Approved by Ops Head",
		ip: "192.168.1.18",
		sev: "Critical",
	},
	{
		id: "LOG-00871",
		ts: "2026-02-10T11:55:38",
		user: "Recruitment Officer",
		role: "Recruiter",
		event: "Status Change",
		module: "Recruitment",
		record: "CAND-4468 — Sunil P. Rao",
		desc: "Candidate moved to offer stage",
		before: "Stage: Interview",
		after: "Stage: Offer Extended",
		ip: "192.168.1.41",
		sev: "Normal",
	},
	{
		id: "LOG-00870",
		ts: "2026-02-10T10:20:09",
		user: "Admin User",
		role: "System Admin",
		event: "Login",
		module: "System",
		record: "—",
		desc: "User login — failed (invalid password, attempt 3)",
		before: "—",
		after: "Session denied",
		ip: "192.168.1.77",
		sev: "High",
	},
	{
		id: "LOG-00869",
		ts: "2026-02-09T17:40:22",
		user: "HR Manager",
		role: "HR Manager",
		event: "Data Update",
		module: "Onboarding",
		record: "HR 15338 — Farrukh A. Karimov",
		desc: "Accommodation assignment updated",
		before: "Camp: Unassigned",
		after: "Camp: Camp B — Room 14",
		ip: "192.168.1.15",
		sev: "Normal",
	},
	{
		id: "LOG-00868",
		ts: "2026-02-09T16:10:03",
		user: "System (Auto)",
		role: "—",
		event: "Alert Triggered",
		module: "Alerts",
		record: "HR 6620 — Labor Card",
		desc: "Automated alert triggered: labor card renewal due in 15 days",
		before: "—",
		after: "ALT-2026-002 created",
		ip: "System",
		sev: "Normal",
	},
	{
		id: "LOG-00867",
		ts: "2026-02-09T14:55:41",
		user: "Finance Officer",
		role: "Finance Manager",
		event: "Export",
		module: "Payroll",
		record: "WPS File — Jan 2026 (correction)",
		desc: "Corrected WPS CSV re-exported after IBAN mismatch fix",
		before: "—",
		after: "File downloaded by Finance",
		ip: "192.168.1.22",
		sev: "High",
	},
];

const SEVERITY_STYLES = {
	Critical: {
		className: "bg-red-50 text-red-700 border-red-200 hover:bg-red-50",
		icon: ShieldAlert,
	},
	High: {
		className: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-50",
		icon: AlertTriangle,
	},
	Normal: {
		className:
			"bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-100",
		icon: ShieldCheck,
	},
	Info: {
		className: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-50",
		icon: Info,
	},
};

function formatTs(ts) {
	const d = new Date(ts);
	const day = d.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "2-digit",
	});
	const time = d.toLocaleTimeString("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
	});
	return { day, time };
}

const PAGE_SIZE = 8;

export default function AuditLogTable() {
	const [page, setPage] = useState(1);
	const [query, setQuery] = useState("");
	const [severityFilter, setSeverityFilter] = useState("All");

	const filtered = useMemo(() => {
		return RAW_LOGS.filter((row) => {
			const matchesSeverity =
				severityFilter === "All" || row.sev === severityFilter;
			const q = query.trim().toLowerCase();
			const matchesQuery =
				!q ||
				row.id.toLowerCase().includes(q) ||
				row.user.toLowerCase().includes(q) ||
				row.module.toLowerCase().includes(q) ||
				row.record.toLowerCase().includes(q) ||
				row.desc.toLowerCase().includes(q) ||
				row.event.toLowerCase().includes(q);
			return matchesSeverity && matchesQuery;
		});
	}, [query, severityFilter]);

	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const clampedPage = Math.min(page, totalPages);
	const pageRows = filtered.slice(
		(clampedPage - 1) * PAGE_SIZE,
		clampedPage * PAGE_SIZE,
	);

	const severityOptions = ["All", "Critical", "High", "Normal", "Info"];

	const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
		.filter(
			(p) => p === 1 || p === totalPages || Math.abs(p - clampedPage) <= 1,
		)
		.reduce((acc, p, i, arr) => {
			if (i > 0 && p - arr[i - 1] > 1) acc.push("…");
			acc.push(p);
			return acc;
		}, []);

	return (
		<div className="min-h-full w-full bg-slate-50 p-4 sm:p-6 font-sans">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-5 flex flex-col gap-1">
					<div className="flex items-center gap-2">
						<div className="h-2 w-2 rounded-full bg-slate-900" />
						<span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
							Compliance &amp; Audit Trail
						</span>
					</div>
					<h1 className="text-xl font-semibold text-slate-900">
						System Audit Log
					</h1>
					<p className="text-sm text-slate-500">
						{filtered.length} record{filtered.length !== 1 ? "s" : ""} · showing
						page {clampedPage} of {totalPages}
					</p>
				</div>

				{/* Controls */}
				<div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="relative w-full sm:max-w-xs">
						<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
						<Input
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								setPage(1);
							}}
							placeholder="Search logs, users, modules…"
							className="pl-9 bg-white"
						/>
					</div>

					<div className="flex flex-wrap gap-1.5">
						{severityOptions.map((opt) => {
							const active = severityFilter === opt;
							return (
								<Button
									key={opt}
									size="sm"
									variant={active ? "default" : "outline"}
									className={`h-7 rounded-full px-3 text-xs ${
										active
											? "bg-slate-900 hover:bg-slate-800"
											: "bg-white text-slate-600"
									}`}
									onClick={() => {
										setSeverityFilter(opt);
										setPage(1);
									}}
								>
									{opt}
								</Button>
							);
						})}
					</div>
				</div>

				{/* Table */}
				<div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
					<div className="overflow-x-auto">
						<Table>
							<TableHeader>
								<TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Log ID
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Timestamp
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										User
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Event
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Module / Record
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Change
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										IP Address
									</TableHead>
									<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
										Severity
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{pageRows.map((row) => {
									const { day, time } = formatTs(row.ts);
									const sev = SEVERITY_STYLES[row.sev];
									const SevIcon = sev.icon;
									return (
										<TableRow key={row.id} className="hover:bg-slate-50/70">
											<TableCell className="whitespace-nowrap font-mono text-[12.5px] text-slate-500">
												{row.id}
											</TableCell>
											<TableCell className="whitespace-nowrap">
												<div className="text-slate-700">{day}</div>
												<div className="font-mono text-[11px] text-slate-400">
													{time}
												</div>
											</TableCell>
											<TableCell className="whitespace-nowrap">
												<div className="font-medium text-slate-800">
													{row.user}
												</div>
												<div className="text-[11px] text-slate-400">
													{row.role}
												</div>
											</TableCell>
											<TableCell className="whitespace-nowrap text-slate-600">
												{row.event}
											</TableCell>
											<TableCell className="min-w-[220px]">
												<div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
													{row.module}
												</div>
												<div className="text-slate-700">{row.record}</div>
												<div className="mt-0.5 max-w-xs text-[12.5px] text-slate-500">
													{row.desc}
												</div>
											</TableCell>
											<TableCell className="min-w-[190px]">
												<div className="text-[12px] text-slate-400 line-through decoration-slate-300">
													{row.before}
												</div>
												<div className="text-[12.5px] font-medium text-slate-700">
													{row.after}
												</div>
											</TableCell>
											<TableCell className="whitespace-nowrap font-mono text-[12px] text-slate-500">
												{row.ip}
											</TableCell>
											<TableCell className="whitespace-nowrap">
												<Badge
													variant="outline"
													className={`gap-1 font-medium ${sev.className}`}
												>
													<SevIcon className="h-3 w-3" />
													{row.sev}
												</Badge>
											</TableCell>
										</TableRow>
									);
								})}
								{pageRows.length === 0 && (
									<TableRow>
										<TableCell
											colSpan={8}
											className="py-10 text-center text-sm text-slate-400"
										>
											No log entries match your filters.
										</TableCell>
									</TableRow>
								)}
							</TableBody>
						</Table>
					</div>

					{/* Pagination */}
					<div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
						<p className="text-xs text-slate-500">
							Showing{" "}
							<span className="font-medium text-slate-700">
								{filtered.length === 0 ? 0 : (clampedPage - 1) * PAGE_SIZE + 1}
							</span>{" "}
							–{" "}
							<span className="font-medium text-slate-700">
								{Math.min(clampedPage * PAGE_SIZE, filtered.length)}
							</span>{" "}
							of{" "}
							<span className="font-medium text-slate-700">
								{filtered.length}
							</span>{" "}
							entries
						</p>

						<div className="flex items-center gap-1">
							<Button
								variant="outline"
								size="sm"
								className="h-7 gap-1 px-2.5 text-xs"
								onClick={() => setPage((p) => Math.max(1, p - 1))}
								disabled={clampedPage === 1}
							>
								<ChevronLeft className="h-3.5 w-3.5" />
								Prev
							</Button>

							{pageNumbers.map((p, i) =>
								p === "…" ? (
									<span
										key={`ellipsis-${i}`}
										className="px-1.5 text-xs text-slate-400"
									>
										…
									</span>
								) : (
									<Button
										key={p}
										size="sm"
										variant={p === clampedPage ? "default" : "ghost"}
										className={`h-7 min-w-[1.75rem] px-2 text-xs ${
											p === clampedPage
												? "bg-slate-900 hover:bg-slate-800"
												: "text-slate-600"
										}`}
										onClick={() => setPage(p)}
									>
										{p}
									</Button>
								),
							)}

							<Button
								variant="outline"
								size="sm"
								className="h-7 gap-1 px-2.5 text-xs"
								onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
								disabled={clampedPage === totalPages}
							>
								Next
								<ChevronRight className="h-3.5 w-3.5" />
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
