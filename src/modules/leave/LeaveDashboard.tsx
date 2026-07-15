import { AlertCircle, CalendarDays, Plane, Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import NewLeaveRequest from "./NewLeaveRequest";
import { useAppDispatch } from "@/store/store";
import { setNewRequestVisibility } from "./store/leave-slice";

// ---------- Types ----------
type LeaveRequest = {
	id: string;
	name: string;
	initials: string;
	leaveType: string;
	days: number;
	dateRange: string;
	note: string;
};

type LeaveBalance = {
	id: string;
	employee: string;
	annual: number;
	used: number;
	remaining: number;
};

// ---------- Mock Data ----------
const summaryCards = [
	{
		icon: CalendarDays,
		label: "Pending approvals",
		value: 9,
		sublabel: "Awaiting manager",
	},
	{
		icon: Plane,
		label: "Active leaves",
		value: 61,
		sublabel: "12 return this week",
	},
	{
		icon: AlertCircle,
		label: "Overdue returns",
		value: 2,
		sublabel: "Not returned on date",
	},
];

const leaveRequests: LeaveRequest[] = [
	{
		id: "1",
		name: "Bikash Tamang",
		initials: "BT",
		leaveType: "Annual leave",
		days: 14,
		dateRange: "20 Jul – 3 Aug",
		note: "Flight booked: QR571 20 Jul",
	},
	{
		id: "2",
		name: "Anil Shrestha",
		initials: "AS",
		leaveType: "Compassionate leave",
		days: 5,
		dateRange: "15 Jul",
		note: "No flight required",
	},
	{
		id: "3",
		name: "Suresh Murugan",
		initials: "SM",
		leaveType: "Emergency leave",
		days: 3,
		dateRange: "16 Jul",
		note: "Local — no flight",
	},
];

const leaveBalances: LeaveBalance[] = [
	{ id: "1", employee: "Rajan Adhikari", annual: 30, used: 9, remaining: 21 },
	{ id: "2", employee: "Bikash Tamang", annual: 30, used: 23, remaining: 7 },
	{ id: "3", employee: "Suresh Murugan", annual: 30, used: 16, remaining: 14 },
	{ id: "4", employee: "Prabin Karki", annual: 30, used: 9, remaining: 21 },
	{ id: "5", employee: "Md. Hasan", annual: 30, used: 9, remaining: 21 },
];

const LeaveDashboard = () => {
	const handleApprove = (id: string) => {
		console.log("Approve", id);
	};

	const handleReject = (id: string) => {
		console.log("Reject", id);
	};

	const dispatch=useAppDispatch()
	const newRequestButtonHandler=()=>{
		dispatch(setNewRequestVisibility(true))
	}

	return (
		<div className="min-h-screen bg-background space-y-6">
			<NewLeaveRequest/>
			{/* ---------------- Summary Cards ---------------- */}
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
				{summaryCards.map(({ icon: Icon, label, value, sublabel }) => (
					<Card key={label} className="bg-card border-border">
						<CardHeader>
							<div className="flex items-center gap-2 text-muted-foreground">
								<Icon className="h-4 w-4" />
								<span className="text-sm">{label}</span>
							</div>
						</CardHeader>
						<CardContent>
							<p className="text-4xl font-semibold text-foreground">
								{value}
							</p>
							<p className="text-sm text-muted-foreground mt-1">
								{sublabel}
							</p>
						</CardContent>
					</Card>
				))}
			</div>

			{/* ---------------- Main Content ---------------- */}
			<div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-6">
				{/* Leave requests — pending */}
				<Card className="bg-card border-border">
					<CardHeader className="flex flex-row items-center justify-between">
						<h2 className="text-base font-semibold text-foreground">
							Leave requests — pending
						</h2>
						<Button size="sm" onClick={()=>newRequestButtonHandler()}>
							<Plus className="h-4 w-4" />
							New request
						</Button>
					</CardHeader>
					<CardContent className="p-0">
						{leaveRequests.map((request, index) => (
							<div key={request.id}>
								<div className="flex items-start sm:items-center justify-between gap-4 px-6 py-4 flex-col sm:flex-row">
									<div className="flex items-start gap-3">
										<Avatar className="h-10 w-10 border border-border shrink-0">
											<AvatarFallback className="text-xs font-semibold">
												{request.initials}
											</AvatarFallback>
										</Avatar>
										<div>
											<p className="text-sm font-semibold text-foreground">
												{request.name}
											</p>
											<p className="text-sm text-muted-foreground">
												{request.leaveType} · {request.days} days ·{" "}
												{request.dateRange}
											</p>
											<p className="text-sm text-muted-foreground">
												{request.note}
											</p>
										</div>
									</div>
									<div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
										<Button
											variant="secondary"
											size="sm"
											onClick={() => handleApprove(request.id)}
										>
											Approve
										</Button>
										<Button
											variant="secondary"
											size="sm"
											onClick={() => handleReject(request.id)}
										>
											Reject
										</Button>
									</div>
								</div>
								{index < leaveRequests.length - 1 && <Separator />}
							</div>
						))}
					</CardContent>
				</Card>

				{/* Leave balances */}
				<Card className="bg-card border-border">
					<CardHeader>
						<h2 className="text-base font-semibold text-foreground">
							Leave balances
						</h2>
					</CardHeader>
					<CardContent className="p-0">
						<Table>
							<TableHeader>
								<TableRow className="hover:bg-transparent">
									<TableHead className="text-xs uppercase tracking-wide">
										Employee
									</TableHead>
									<TableHead className="text-xs uppercase tracking-wide">
										Annual
									</TableHead>
									<TableHead className="text-xs uppercase tracking-wide">
										Used
									</TableHead>
									<TableHead className="text-xs uppercase tracking-wide">
										Remaining
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{leaveBalances.map((balance) => (
									<TableRow key={balance.id}>
										<TableCell className="font-semibold text-foreground">
											{balance.employee}
										</TableCell>
										<TableCell className="text-foreground">
											{balance.annual}
										</TableCell>
										<TableCell className="text-foreground">
											{balance.used}
										</TableCell>
										<TableCell>
											<Badge
												variant="outline"
												className="rounded-full font-normal"
											>
												{balance.remaining} days
											</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default LeaveDashboard;