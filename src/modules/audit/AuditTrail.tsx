import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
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

const logTableData = [
	{
		logId: "LOG-00891",
		timestamp: "12-Feb-26 09:12:44",
		user: "Admin User",
		role: "System Admin",
		eventType: "Login",
		module: "System",
		recordAffected: null,
		description: "User login — successful",
		beforeValue: null,
		afterValue: "Session started",
		ipAddress: "192.168.1.10",
		severity: "Info",
	},
	{
		logId: "LOG-00890",
		timestamp: "12-Feb-26 08:45:21",
		user: "Finance Officer",
		role: "Finance Manager",
		eventType: "Approval",
		module: "Billing",
		recordAffected: "Invoice 3440MFO-0226INV",
		description: "Invoice approved for submission to client EF",
		beforeValue: "Status: Draft",
		afterValue: "Status: Approved",
		ipAddress: "192.168.1.22",
		severity: "Normal",
	},
	{
		logId: "LOG-00889",
		timestamp: "12-Feb-26 08:30:05",
		user: "HR Manager",
		role: "HR Manager",
		eventType: "Status Change",
		module: "Onboarding",
		recordAffected: "HR 15342 — Jean K. Lansang",
		description: "Employee onboarding status updated",
		beforeValue: "In Progress",
		afterValue: "Ready to Mobilize",
		ipAddress: "192.168.1.15",
		severity: "Normal",
	},
	{
		logId: "LOG-00888",
		timestamp: "12-Feb-26 07:55:12",
		user: "Operations Head",
		role: "Ops Head",
		eventType: "Gate Override",
		module: "Mobilization",
		recordAffected: "HR NEW-002 — Soft Contract",
		description:
			"Soft contract bypass — executive override. Reason: Urgent deployment required.",
		beforeValue: "Soft Contract: Not Signed",
		afterValue: "Override: Approved by Ops Head",
		ipAddress: "192.168.1.18",
		severity: "Critical",
	},
	{
		logId: "LOG-00887",
		timestamp: "12-Feb-26 07:30:00",
		user: "System (Auto)",
		role: null,
		eventType: "Alert Triggered",
		module: "Alerts",
		recordAffected: "HR 15342 — QID",
		description: "Automated alert triggered: QID expiry overdue (10-Jan-26)",
		beforeValue: null,
		afterValue: "ALT-2026-001 created",
		ipAddress: "System",
		severity: "Critical",
	},
	{
		logId: "LOG-00886",
		timestamp: "12-Feb-26 06:00:00",
		user: "System (Backup)",
		role: null,
		eventType: "Backup",
		module: "System",
		recordAffected: "Full DB",
		description: "Scheduled daily backup completed — 03:00 AM. Size: 4.2 GB.",
		beforeValue: null,
		afterValue: "Backup successful",
		ipAddress: "System",
		severity: "Info",
	},
	{
		logId: "LOG-00885",
		timestamp: "11-Feb-26 17:22:33",
		user: "Finance Officer",
		role: "Finance Manager",
		eventType: "Export",
		module: "Payroll",
		recordAffected: "WPS File — Jan 2026",
		description:
			"WPS CSV file exported and downloaded. SIF_13145601_CBQ_20260201_0810.csv",
		beforeValue: null,
		afterValue: "File downloaded by Finance",
		ipAddress: "192.168.1.22",
		severity: "Normal",
	},
	{
		logId: "LOG-00884",
		timestamp: "11-Feb-26 16:45:00",
		user: "PRO Officer",
		role: "PRO",
		eventType: "Data Update",
		module: "Doc Verify",
		recordAffected: "HR 3596 — QID",
		description: "QID renewal initiated — document uploaded",
		beforeValue: "Status: Expired",
		afterValue: "Status: In Process",
		ipAddress: "192.168.1.30",
		severity: "High",
	},
];
const AuditTrailPage = () => {
	return (
		<main>
			{/* page title */}
			<div className="mx-auto max-w-350 space-y-6 my-2">
				<div>
					<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
						Audit Logs
					</p>
					<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
						System Event Trail & Change History
					</h1>
				</div>
			</div>

			{/* Search and filter bar */}
			<Card>
				<CardContent className="p-6">
					<div className="flex flex-col gap-6 lg:flex-row">
						{/* left: date range + actions */}
						<div className="flex-1 space-y-4">
							<div className="space-y-2">
								<Label>Date Range</Label>
								<Input placeholder="From — To date" />
							</div>

							<div className="flex gap-2"></div>
						</div>

						{/* right: filters grid */}
						<div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
							<div className="space-y-2">
								<Label>Event Category</Label>
								<Select
									onValueChange={(value) => console.log(value)}
									value="all"
								>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="All Events" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Events</SelectItem>
										<SelectItem value="login">Login</SelectItem>
										<SelectItem value="create">Create</SelectItem>
										<SelectItem value="update">Update</SelectItem>
										<SelectItem value="delete">Delete</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<Label>Module</Label>
								<Select
									onValueChange={(value) => console.log(value)}
									value="all"
								>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="All Modules" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Modules</SelectItem>
										<SelectItem value="documents">Documents</SelectItem>
										<SelectItem value="hr">HR</SelectItem>
										<SelectItem value="finance">Finance</SelectItem>
										<SelectItem value="settings">Settings</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<Label>User</Label>
								<Select
									onValueChange={(value) => console.log(value)}
									value="all"
								>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="All Users" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Users</SelectItem>
										<SelectItem value="hr-officer">HR Officer</SelectItem>
										<SelectItem value="admin">Admin</SelectItem>
										<SelectItem value="pro">PRO</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<Label>Severity</Label>
								<Select
									onValueChange={(value) => console.log(value)}
									value="all"
								>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="All" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All</SelectItem>
										<SelectItem value="info">Info</SelectItem>
										<SelectItem value="warning">Warning</SelectItem>
										<SelectItem value="critical">Critical</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>
					</div>
				</CardContent>
				<CardFooter className="flex flex-col">
					<div className="flex gap-4 justify-start w-full mb-4">
						<Button onClick={() => console.log("search logs")}>
							Search Logs
						</Button>
						<Button
							variant="outline"
							onClick={() => console.log("export audit log")}
						>
							Export Audit Log
						</Button>
					</div>
					<div className="flex  flex-wrap gap-2">
						<Badge variant={"outline"}>Commercial Gate Overrides - 2</Badge>
						<Badge variant={"outline"}>Soft Contract Bypasses - 1</Badge>
						<Badge variant={"outline"}>Failed Login Attempts - 4</Badge>
						<Badge variant={"outline"}>Permission Changes - 3</Badge>
						<Badge variant={"outline"}>Bulk Data Exports - 12</Badge>
						<Badge variant={"outline"}>System Config Changes - 5</Badge>
					</div>
				</CardFooter>
			</Card>

			{/* Audit Table */}
			<h1 className="border-l-4 border-blue-500 pl-4 my-4 text-secondary-foreground font-bold text-xl">
				Audit Log — Recent Events
			</h1>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Log ID</TableHead>
						<TableHead>Timestamp</TableHead>
						<TableHead>User</TableHead>
						<TableHead>Role</TableHead>
						<TableHead>Event Type</TableHead>
						<TableHead>Module</TableHead>
						<TableHead>Record Affected</TableHead>
						<TableHead>Description</TableHead>
						<TableHead>Before Value</TableHead>
						<TableHead>After Value</TableHead>
						<TableHead>IP Address</TableHead>
						<TableHead>Severity</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{logTableData.map((item) => (
						<TableRow key={item.logId}>
							<TableCell>{item.logId}</TableCell>
							<TableCell>{item.timestamp}</TableCell>
							<TableCell>{item.user}</TableCell>
							<TableCell>{item.role}</TableCell>
							<TableCell>{item.eventType}</TableCell>
							<TableCell>{item.module}</TableCell>
							<TableCell>{item.recordAffected}</TableCell>
							<TableCell>{item.description}</TableCell>
							<TableCell>{item.beforeValue}</TableCell>
							<TableCell>{item.afterValue}</TableCell>
							<TableCell>{item.ipAddress}</TableCell>
							<TableCell>{item.severity}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			<Pagination className="mt-6">
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious href="/audit-trail" />
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/audit-trail" isActive>
							1
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/audit-trail">2</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/audit-trail">3</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<PaginationNext href="/audit-trail" />
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</main>
	);
};

export default AuditTrailPage;
