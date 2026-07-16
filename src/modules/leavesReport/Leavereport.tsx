import {
	CalendarDays,
	ClipboardList,
	Minus,
	TrendingDown,
	TrendingUp,
	X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DayStatus =
	| "present"
	| "sick"
	| "vacation"
	| "home_quarantine"
	| "other"
	| "weekend"
	| "empty";

interface DayCell {
	date: number | null;
	status: DayStatus;
}

interface EmployeeOption {
	id: string;
	name: string;
}

interface KeyStats {
	totalLeave: number | null;
	workingDays: number;
	presentDays: number;
	sickDays: number | null;
	vacationDays: number | null;
	dutyFromSecondHalf: number | null;
	negativePoints: number | null;
	homeQuarantine: number | null;
	otherReason: number | null;
	lastYearWorkingDays: number;
	yoyChangePct: number;
}


const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] as const;

const MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
] as const;

const EMPLOYEES: EmployeeOption[] = [
	{ id: "ect-khan", name: "Ect Khan" },
	{ id: "priya-shah", name: "Priya Shah" },
	{ id: "marcus-lee", name: "Marcus Lee" },
];

const STATUS_META: Record<
	Exclude<DayStatus, "empty">,
	{ label: string; className: string }
> = {
	present: {
		label: "Present",
		className:
			"bg-[var(--card)] text-[var(--foreground)] border-[var(--border)]",
	},
	weekend: {
		label: "Weekend",
		className:
			"bg-[var(--muted)] text-[var(--muted-foreground)] border-[var(--border)]",
	},
	sick: {
		label: "Sick",
		className:
			"bg-[var(--destructive)]/10 text-[var(--destructive)] border-[var(--destructive)]/30",
	},
	vacation: {
		label: "Vacation",
		className:
			"bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/30",
	},
	home_quarantine: {
		label: "Home quarantine",
		className:
			"bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/30",
	},
	other: {
		label: "Other reason",
		className:
			"bg-[var(--secondary)] text-[var(--secondary-foreground)] border-[var(--border)]",
	},
};


type Overrides = Record<string, Exclude<DayStatus, "present" | "weekend" | "empty">>;

const MOCK_ATTENDANCE: Record<string, Record<number, Overrides>> = {
	"ect-khan": {
		2026: {
			"0-5": "sick",
			"0-6": "sick",
			"1-16": "vacation",
			"1-17": "vacation",
			"1-18": "vacation",
			"2-2": "other",
			"3-9": "home_quarantine",
			"3-10": "home_quarantine",
			"3-13": "home_quarantine",
			"4-1": "sick",
			"5-22": "vacation",
			"5-23": "vacation",
			"5-24": "vacation",
			"5-25": "vacation",
			"5-26": "vacation",
			"6-14": "sick",
			"6-15": "other",
			"7-8": "vacation",
			"8-3": "sick",
			"9-19": "other",
			"10-26": "vacation",
			"10-27": "vacation",
			"11-24": "vacation",
			"11-31": "other",
		},
		2025: {
			"1-10": "sick",
			"3-4": "vacation",
			"3-5": "vacation",
			"6-1": "sick",
			"8-15": "vacation",
			"10-11": "home_quarantine",
		},
	},
	"priya-shah": {
		2026: {
			"0-12": "vacation",
			"0-13": "vacation",
			"2-20": "sick",
			"4-4": "other",
			"6-7": "vacation",
			"6-8": "vacation",
			"9-9": "sick",
		},
	},
	"marcus-lee": {
		2026: {
			"1-2": "sick",
			"4-18": "vacation",
			"4-19": "vacation",
			"4-20": "vacation",
			"7-27": "home_quarantine",
			"10-3": "other",
		},
	},
};

function getOverrides(employeeId: string, year: number): Overrides {
	return MOCK_ATTENDANCE[employeeId]?.[year] ?? {};
}


interface LeaveRecord {
	employeeName: string;
	startDate: string;
	endDate: string | null;
	type: "Sick Leave" | "Vacation" | "Absent" | "Half Day";
	days: number | null;
	remarks: string;
}

const LEAVE_TRACKER_RECORDS: LeaveRecord[] = [
	{
		employeeName: "Ecm Saad",
		startDate: "Sat, Jan 03, 2026",
		endDate: "Sat, Jan 03, 2026",
		type: "Sick Leave",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecn Kanaan",
		startDate: "Mon, Jan 05, 2026",
		endDate: "Mon, Jan 05, 2026",
		type: "Sick Leave",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Eco Hussain",
		startDate: "Mon, Jan 05, 2026",
		endDate: "Mon, Jan 05, 2026",
		type: "Absent",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecp Masoud",
		startDate: "Wed, Jan 07, 2026",
		endDate: null,
		type: "Absent",
		days: null,
		remarks: "",
	},
	{
		employeeName: "Ecq Tarek",
		startDate: "Mon, Jan 12, 2026",
		endDate: "Mon, Jan 12, 2026",
		type: "Sick Leave",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecr Yildirim",
		startDate: "Fri, Jan 09, 2026",
		endDate: null,
		type: "Vacation",
		days: null,
		remarks: "",
	},
	{
		employeeName: "Ecs Rizvi",
		startDate: "Sat, Jan 17, 2026",
		endDate: "Sat, Jan 24, 2026",
		type: "Vacation",
		days: null,
		remarks: "",
	},
	{
		employeeName: "Ect Khan",
		startDate: "Thu, Jan 22, 2026",
		endDate: "Thu, Jan 22, 2026",
		type: "Half Day",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecu Lubna",
		startDate: "Sat, Jan 24, 2026",
		endDate: "Sat, Jan 24, 2026",
		type: "Sick Leave",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecv Yumna",
		startDate: "Thu, Jan 29, 2026",
		endDate: null,
		type: "Vacation",
		days: null,
		remarks: "",
	},
	{
		employeeName: "Ecw Raed",
		startDate: "Mon, Feb 02, 2026",
		endDate: "Mon, Feb 02, 2026",
		type: "Sick Leave",
		days: 1,
		remarks: "",
	},
	{
		employeeName: "Ecx Layal",
		startDate: "Sun, Feb 01, 2026",
		endDate: "Sun, Feb 01, 2026",
		type: "Vacation",
		days: null,
		remarks: "",
	},
	{
		employeeName: "Ecy Mazen",
		startDate: "Sat, Feb 14, 2026",
		endDate: "Sat, Feb 14, 2026",
		type: "Sick Leave",
		days: null,
		remarks: "",
	},
];

const LEAVE_TYPE_BADGE: Record<LeaveRecord["type"], string> = {
	"Sick Leave":
		"bg-[var(--destructive)]/10 text-[var(--destructive)] border-[var(--destructive)]/30",
	Vacation:
		"bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/30",
	Absent:
		"bg-[var(--secondary)] text-[var(--secondary-foreground)] border-[var(--border)]",
	"Half Day":
		"bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/30",
};


function daysInMonth(year: number, monthIndex: number): number {
	return new Date(year, monthIndex + 1, 0).getDate();
}

function firstWeekday(year: number, monthIndex: number): number {
	return new Date(year, monthIndex, 1).getDay();
}

function buildMonthGrid(
	year: number,
	monthIndex: number,
	overrides: Overrides,
): DayCell[] {
	const total = daysInMonth(year, monthIndex);
	const startOffset = firstWeekday(year, monthIndex);
	const cells: DayCell[] = [];

	for (let i = 0; i < startOffset; i++) {
		cells.push({ date: null, status: "empty" });
	}

	for (let d = 1; d <= total; d++) {
		const weekday = new Date(year, monthIndex, d).getDay();
		const isWeekend = weekday === 0 || weekday === 6;
		const override = overrides[`${monthIndex}-${d}`];
		cells.push({
			date: d,
			status: override ?? (isWeekend ? "weekend" : "present"),
		});
	}

	while (cells.length % 7 !== 0) {
		cells.push({ date: null, status: "empty" });
	}

	while (cells.length < 42) {
		cells.push({ date: null, status: "empty" });
	}

	return cells;
}

/** Derives key statistics for the year from the override map. */
function computeStats(overrides: Overrides, lastYearOverrides: Overrides, year: number): KeyStats {
	const counts = { sick: 0, vacation: 0, home_quarantine: 0, other: 0 };
	for (const status of Object.values(overrides)) {
		counts[status] += 1;
	}

	const totalLeave =
		counts.sick + counts.vacation + counts.home_quarantine + counts.other;

	let totalDaysInYear = 0;
	let weekendDays = 0;
	for (let m = 0; m < 12; m++) {
		const total = daysInMonth(year, m);
		totalDaysInYear += total;
		for (let d = 1; d <= total; d++) {
			const weekday = new Date(year, m, d).getDay();
			if (weekday === 0 || weekday === 6) weekendDays += 1;
		}
	}
	const workingDays = totalDaysInYear - weekendDays - totalLeave;
	const presentDays = workingDays;

	const lastYearLeave = Object.keys(lastYearOverrides).length;
	// Approximate last year's working days using the same weekend ratio.
	const lastYearWorkingDays = totalDaysInYear - weekendDays - lastYearLeave;

	const yoyChangePct =
		lastYearWorkingDays === 0
			? 0
			: Math.round(
					((workingDays - lastYearWorkingDays) / lastYearWorkingDays) * 100,
				);

	return {
		totalLeave,
		workingDays,
		presentDays,
		sickDays: counts.sick,
		vacationDays: counts.vacation,
		dutyFromSecondHalf: 4,
		negativePoints: 1,
		homeQuarantine: counts.home_quarantine,
		otherReason: counts.other,
		lastYearWorkingDays,
		yoyChangePct,
	};
}

function formatStat(value: number | null): string {
	return value === null ? "—" : value.toLocaleString();
}

function DayBadge({ cell }: { cell: DayCell }) {
	if (cell.date === null) {
		return <div className="h-8 w-8" />;
	}
	const meta = STATUS_META[cell.status === "empty" ? "present" : cell.status];
	return (
		<div
			className={`flex h-8 w-8 items-center justify-center rounded-md border text-xs font-medium ${meta.className}`}
			title={meta.label}
		>
			{cell.date}
		</div>
	);
}

function MonthCalendar({
	year,
	monthIndex,
	monthName,
	overrides,
}: {
	year: number;
	monthIndex: number;
	monthName: string;
	overrides: Overrides;
}) {
	const cells = useMemo(
		() => buildMonthGrid(year, monthIndex, overrides),
		[year, monthIndex, overrides],
	);

	return (
		<Card className="bg-card text-card-foreground border-border">
			<CardHeader className="pb-2">
				<CardTitle className="text-sm font-semibold text-foreground">
					{monthName}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="grid grid-cols-7 gap-1 mb-1">
					{WEEKDAYS.map((w) => (
						<div
							key={w}
							className="flex h-6 items-center justify-center text-[10px] font-medium text-muted-foreground"
						>
							{w}
						</div>
					))}
				</div>
				<div className="grid grid-cols-7 gap-1">
					{cells.map((cell) => (
						<DayBadge key={cell.date} cell={cell} />
					))}
				</div>
			</CardContent>
		</Card>
	);
}

function StatCard({
	label,
	value,
	emphasize,
}: {
	label: string;
	value: string;
	emphasize?: boolean;
}) {
	return (
		<div className="rounded-lg border border-border bg-muted px-4 py-3">
			<p className="text-xs font-medium text-muted-foreground">
				{label}
			</p>
			<p
				className={`mt-1 text-lg font-semibold ${
					emphasize ? "text-primary" : "text-foreground"
				}`}
			>
				{value}
			</p>
		</div>
	);
}

function YoyIndicator({ pct }: { pct: number }) {
	const isUp = pct > 0;
	const isFlat = pct === 0;
	const Icon = isFlat ? Minus : isUp ? TrendingUp : TrendingDown;
	const tone = isFlat
		? "text-[var(--muted-foreground)] bg-[var(--muted)] border-[var(--border)]"
		: isUp
			? "text-[var(--foreground)] bg-[var(--accent)]/15 border-[var(--accent)]/30"
			: "text-[var(--destructive)] bg-[var(--destructive)]/10 border-[var(--destructive)]/30";

	return (
		<Badge
			variant="outline"
			className={`gap-1 border ${tone} px-2 py-1 text-xs font-medium`}
		>
			<Icon className="h-3.5 w-3.5" />
			{isFlat ? "No change" : `${isUp ? "+" : ""}${pct}%`} vs last year
		</Badge>
	);
}

function LeaveTrackerPanel({ onClose }: { onClose: () => void }) {
	return (
		<Card className="mb-6 bg-card border-border">
			<CardHeader className="flex flex-row items-center justify-between space-y-0">
				<div className="flex items-center gap-2">
					<ClipboardList className="h-4 w-4 text-primary" />
					<CardTitle className="text-base">
						Employee leave tracker
					</CardTitle>
				</div>
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8 text-muted-foreground hover:text-foreground"
					onClick={onClose}
				>
					<X className="h-4 w-4" />
				</Button>
			</CardHeader>
			<CardContent>
				<div className="overflow-x-auto">
					<Table>
						<TableHeader>
							<TableRow className="border-border">
								<TableHead className="text-muted-foreground">
									Employee name
								</TableHead>
								<TableHead className="text-muted-foreground">
									Start date
								</TableHead>
								<TableHead className="text-muted-foreground">
									End date
								</TableHead>
								<TableHead className="text-muted-foreground">
									Type of leave
								</TableHead>
								<TableHead className="text-right text-muted-foreground">
									Days / points
								</TableHead>
								<TableHead className="text-muted-foreground">
									Remarks
								</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{LEAVE_TRACKER_RECORDS.map((record,) => (
								<TableRow key={record.days} className="border-border">
									<TableCell className="font-medium">
										{record.employeeName}
									</TableCell>
									<TableCell>{record.startDate}</TableCell>
									<TableCell>{record.endDate ?? "—"}</TableCell>
									<TableCell>
										<Badge
											variant="outline"
											className={`border text-xs font-medium ${LEAVE_TYPE_BADGE[record.type]}`}
										>
											{record.type}
										</Badge>
									</TableCell>
									<TableCell className="text-right">
										{record.days ?? "—"}
									</TableCell>
									<TableCell className="text-muted-foreground">
										{record.remarks || "—"}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</CardContent>
		</Card>
	);
}


export default function AttendanceReport() {
	const [employeeId, setEmployeeId] = useState<string>(EMPLOYEES[0].id);
	const [year, setYear] = useState<number>(2026);
	const [showLeaveTracker, setShowLeaveTracker] = useState(false);

	const employee = EMPLOYEES.find((e) => e.id === employeeId) ?? EMPLOYEES[0];

	const overrides = useMemo(
		() => getOverrides(employeeId, year),
		[employeeId, year],
	);
	const lastYearOverrides = useMemo(
		() => getOverrides(employeeId, year - 1),
		[employeeId, year],
	);

	const stats: KeyStats = useMemo(
		() => computeStats(overrides, lastYearOverrides, year),
		[overrides, lastYearOverrides, year],
	);

	const legendEntries = Object.entries(STATUS_META) as [
		Exclude<DayStatus, "empty">,
		(typeof STATUS_META)[Exclude<DayStatus, "empty">],
	][];

	return (
		<div className="min-h-screen w-full bg-background text-foreground">
			<div className="mx-auto max-w-6xl px-6 py-8">
				{/* Header */}
				<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-2">
							<CalendarDays className="h-5 w-5 text-primary" />
							<h1 className="text-xl font-semibold">
								Employee attendance record
							</h1>
						</div>
						<p className="text-sm text-muted-foreground">
							Calendar view of daily attendance status by month.
						</p>
					</div>
					<Button
						variant={showLeaveTracker ? "secondary" : "outline"}
						className="gap-2 border-border"
						onClick={() => setShowLeaveTracker((v) => !v)}
					>
						<ClipboardList className="h-4 w-4" />
						{showLeaveTracker ? "Hide leave tracker" : "Employee leave tracker"}
					</Button>
				</div>

				{showLeaveTracker ? (
					<LeaveTrackerPanel onClose={() => setShowLeaveTracker(false)} />
				) : (
					<>
						{/* Controls */}
						<Card className="mb-6 bg-card border-border">
							<CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between">
								<div className="flex flex-1 flex-col gap-4 sm:flex-row">
									<div className="flex flex-col gap-1.5">
										<label className="text-xs font-medium text-muted-foreground">
											Select an employee
										</label>
										<Select value={employeeId} onValueChange={setEmployeeId}>
											<SelectTrigger className="w-full sm:w-56 bg-(--input)/20 border-input">
												<SelectValue placeholder="Select employee" />
											</SelectTrigger>
											<SelectContent>
												{EMPLOYEES.map((e) => (
													<SelectItem key={e.id} value={e.id}>
														{e.name}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</div>

									<div className="flex flex-col gap-1.5">
										<label className="text-xs font-medium text-muted-foreground">
											Enter year
										</label>
										<Input
											type="number"
											value={year}
											onChange={(e) => setYear(Number(e.target.value) || year)}
											className="w-full sm:w-32 bg-(--input)/20 border-input"
										/>
									</div>
								</div>

								<div className="flex flex-col items-start gap-1.5 sm:items-end">
									<span className="text-xs font-medium text-muted-foreground">
										Viewing
									</span>
									<Badge className="bg-primary text-primary-foreground hover:bg-primary">
										{employee.name} · {year}
									</Badge>
								</div>
							</CardContent>
						</Card>

						{/* Legend */}
						<div className="mb-6 flex flex-wrap gap-2">
							{legendEntries.map(([key, meta]) => (
								<div
									key={key}
									className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${meta.className}`}
								>
									<span
										className="h-2 w-2 rounded-full"
										style={{ background: "currentColor" }}
									/>
									{meta.label}
								</div>
							))}
						</div>

						{/* Calendar grid */}
						<div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
							{MONTHS.map((name, idx) => (
								<MonthCalendar
									key={name}
									year={year}
									monthIndex={idx}
									monthName={name}
									overrides={overrides}
								/>
							))}
						</div>

						<Separator className="mb-8 bg-border" />

						{/* Key statistics */}
						<Card className="bg-card border-border">
							<CardHeader>
								<CardTitle className="text-base">Key statistics</CardTitle>
							</CardHeader>
							<CardContent className="space-y-6">
								<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
									<StatCard
										label="Total days leave"
										value={formatStat(stats.totalLeave)}
									/>
									<StatCard
										label="Working days"
										value={formatStat(stats.workingDays)}
										emphasize
									/>
									<StatCard
										label="Days present"
										value={formatStat(stats.presentDays)}
										emphasize
									/>
									<StatCard label="Sick days" value={formatStat(stats.sickDays)} />
									<StatCard
										label="Vacation"
										value={formatStat(stats.vacationDays)}
									/>
									<StatCard
										label="Duty from 2nd half"
										value={formatStat(stats.dutyFromSecondHalf)}
									/>
									<StatCard
										label="Negative points"
										value={formatStat(stats.negativePoints)}
									/>
									<StatCard
										label="Home quarantine"
										value={formatStat(stats.homeQuarantine)}
									/>
									<StatCard
										label="Other reason"
										value={formatStat(stats.otherReason)}
									/>
								</div>

								<Separator className="bg-border" />

								<Table>
									<TableHeader>
										<TableRow className="border-border">
											<TableHead className="text-muted-foreground">
												Metric
											</TableHead>
											<TableHead className="text-right text-muted-foreground">
												This year
											</TableHead>
											<TableHead className="text-right text-muted-foreground">
												Last year
											</TableHead>
											<TableHead className="text-right text-muted-foreground">
												Change
											</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										<TableRow className="border-border">
											<TableCell className="font-medium">Working days</TableCell>
											<TableCell className="text-right">
												{stats.workingDays}
											</TableCell>
											<TableCell className="text-right">
												{stats.lastYearWorkingDays}
											</TableCell>
											<TableCell className="text-right">
												<YoyIndicator pct={stats.yoyChangePct} />
											</TableCell>
										</TableRow>
									</TableBody>
								</Table>
							</CardContent>
						</Card>
					</>
				)}
			</div>
		</div>
	);
}