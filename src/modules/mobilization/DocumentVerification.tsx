import {
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	CircleAlert,
	Eye,
	X,
	XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";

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
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setDocumentViewVisibility } from "./store/mobilization-slice";

type DashboardCardTypp = {
	_id: string;
	number: number;
	desc: string;
};

type Employee = {
	hrCode: string;
	fullName: string;
	trade: string;
	site: string;
	passport: boolean;
	passportExpiry: string;
	qid: boolean;
	qidExpiry: string;
	photo: boolean;
	healthCard: boolean;
	healthCardExpiry: string;
	gatePass: boolean;
	gatePassExpiry: string;
	insurance: boolean;
	insuranceSN: string;
	tradeCertificate: string;
	medical: boolean;
	overall: "FULL" | "PARTIAL" | "BLOCKED";
	verifiedBy: string;
};

const dashboardCardList: DashboardCardTypp[] = [
	{ _id: "1", desc: "Total in Pipeline", number: 34 },
	{ _id: "2", desc: "Fully Verified", number: 26 },
	{ _id: "3", desc: "Partially Verified", number: 5 },
	{ _id: "4", desc: "Docs Missing", number: 3 },
	{ _id: "5", desc: "QID Expiry Alert", number: 14 },
];

const employees: Employee[] = [
	{
		hrCode: "13008",
		fullName: "MD Shamim",
		trade: "Helper",
		site: "PINTU",
		passport: true,
		passportExpiry: "01-Oct-32",
		qid: true,
		qidExpiry: "28-Feb-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "30-Jun-26",
		insurance: true,
		insuranceSN: "1512",
		tradeCertificate: "—",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "13030",
		fullName: "Abdullah Al Mamun",
		trade: "Helper",
		site: "PINTU",
		passport: true,
		passportExpiry: "07-Dec-31",
		qid: true,
		qidExpiry: "01-Apr-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: false,
		insuranceSN: "—",
		tradeCertificate: "—",
		medical: true,
		overall: "PARTIAL",
		verifiedBy: "Pending",
	},
	{
		hrCode: "3901",
		fullName: "Sonu Kumar Patel",
		trade: "Rigger",
		site: "PINTU",
		passport: true,
		passportExpiry: "09-Jun-33",
		qid: true,
		qidExpiry: "14-May-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "40",
		tradeCertificate: "✓ TUV.S",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "NEW-002",
		fullName: "Sumon Ahmed",
		trade: "Carpenter",
		site: "ABC",
		passport: true,
		passportExpiry: "08-Sep-29",
		qid: false,
		qidExpiry: "—",
		photo: true,
		healthCard: false,
		healthCardExpiry: "—",
		gatePass: false,
		gatePassExpiry: "—",
		insurance: false,
		insuranceSN: "—",
		tradeCertificate: "—",
		medical: false,
		overall: "BLOCKED",
		verifiedBy: "—",
	},
	{
		hrCode: "13045",
		fullName: "Rafiqul Islam",
		trade: "Electrician",
		site: "ABC",
		passport: true,
		passportExpiry: "12-Mar-30",
		qid: true,
		qidExpiry: "19-Jul-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "22-Aug-26",
		insurance: true,
		insuranceSN: "1780",
		tradeCertificate: "✓ NEBOSH",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "13052",
		fullName: "Vikram Singh",
		trade: "Welder",
		site: "PINTU",
		passport: true,
		passportExpiry: "20-Jan-31",
		qid: true,
		qidExpiry: "03-Sep-26",
		photo: true,
		healthCard: false,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "2210",
		tradeCertificate: "✓ AWS D1.1",
		medical: true,
		overall: "PARTIAL",
		verifiedBy: "Pending",
	},
	{
		hrCode: "13060",
		fullName: "Habibur Rahman",
		trade: "Mason",
		site: "ABC",
		passport: true,
		passportExpiry: "15-Nov-29",
		qid: true,
		qidExpiry: "11-Jun-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "05-Feb-27",
		insurance: true,
		insuranceSN: "3050",
		tradeCertificate: "—",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "NEW-010",
		fullName: "Manoj Kumar",
		trade: "Painter",
		site: "PINTU",
		passport: false,
		passportExpiry: "—",
		qid: false,
		qidExpiry: "—",
		photo: true,
		healthCard: false,
		healthCardExpiry: "—",
		gatePass: false,
		gatePassExpiry: "—",
		insurance: false,
		insuranceSN: "—",
		tradeCertificate: "—",
		medical: false,
		overall: "BLOCKED",
		verifiedBy: "—",
	},
	{
		hrCode: "13071",
		fullName: "Jahangir Alam",
		trade: "Scaffolder",
		site: "ABC",
		passport: true,
		passportExpiry: "02-Apr-32",
		qid: true,
		qidExpiry: "27-Dec-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "3987",
		tradeCertificate: "✓ CISRS",
		medical: true,
		overall: "FULL",
		verifiedBy: "PRO",
	},
	{
		hrCode: "13089",
		fullName: "Ashok Kumar Yadav",
		trade: "Plumber",
		site: "PINTU",
		passport: true,
		passportExpiry: "17-Aug-30",
		qid: true,
		qidExpiry: "09-Mar-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "14-Oct-26",
		insurance: false,
		insuranceSN: "—",
		tradeCertificate: "—",
		medical: true,
		overall: "PARTIAL",
		verifiedBy: "Pending",
	},
	{
		hrCode: "13095",
		fullName: "Nazrul Islam",
		trade: "Helper",
		site: "ABC",
		passport: true,
		passportExpiry: "23-May-33",
		qid: true,
		qidExpiry: "30-Jan-27",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "4210",
		tradeCertificate: "—",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "13102",
		fullName: "Deepak Prasad",
		trade: "Rigger",
		site: "PINTU",
		passport: true,
		passportExpiry: "06-Feb-31",
		qid: true,
		qidExpiry: "18-Apr-26",
		photo: true,
		healthCard: false,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "4560",
		tradeCertificate: "✓ TUV.S",
		medical: false,
		overall: "PARTIAL",
		verifiedBy: "Pending",
	},
	{
		hrCode: "NEW-018",
		fullName: "Rezaul Karim",
		trade: "Carpenter",
		site: "ABC",
		passport: true,
		passportExpiry: "—",
		qid: false,
		qidExpiry: "—",
		photo: false,
		healthCard: false,
		healthCardExpiry: "—",
		gatePass: false,
		gatePassExpiry: "—",
		insurance: false,
		insuranceSN: "—",
		tradeCertificate: "—",
		medical: false,
		overall: "BLOCKED",
		verifiedBy: "—",
	},
	{
		hrCode: "13118",
		fullName: "Bikram Thapa",
		trade: "Electrician",
		site: "PINTU",
		passport: true,
		passportExpiry: "29-Sep-32",
		qid: true,
		qidExpiry: "05-Jul-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "16-Nov-26",
		insurance: true,
		insuranceSN: "4899",
		tradeCertificate: "✓ NEBOSH",
		medical: true,
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "13125",
		fullName: "Firoz Kabir",
		trade: "Mason",
		site: "ABC",
		passport: true,
		passportExpiry: "11-Dec-30",
		qid: true,
		qidExpiry: "22-May-26",
		photo: true,
		healthCard: true,
		healthCardExpiry: "—",
		gatePass: true,
		gatePassExpiry: "—",
		insurance: true,
		insuranceSN: "5122",
		tradeCertificate: "—",
		medical: true,
		overall: "FULL",
		verifiedBy: "PRO",
	},
];

function StatusIcon({ value }: { value: boolean }) {
	return value ? (
		<CheckCircle2 className="mx-auto h-5 w-5 text-green-600" />
	) : (
		<XCircle className="mx-auto h-5 w-5 text-red-600" />
	);
}

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const DocumentVerification = () => {
	const dispatch = useAppDispatch();
	const onViewClick = () => dispatch(setDocumentViewVisibility(true));

	// --- pagination state ---
	const [currentPage, setCurrentPage] = useState(1);
	const [pageSize, setPageSize] = useState(10);

	const totalPages = Math.max(1, Math.ceil(employees.length / pageSize));

	const paginatedEmployees = useMemo(() => {
		const start = (currentPage - 1) * pageSize;
		return employees.slice(start, start + pageSize);
	}, [currentPage, pageSize]);

	const goToPage = (page: number) => {
		setCurrentPage(Math.min(Math.max(page, 1), totalPages));
	};

	const handlePageSizeChange = (value: string) => {
		setPageSize(Number(value));
		setCurrentPage(1); // reset to first page whenever page size changes
	};

	const rangeStart =
		employees.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
	const rangeEnd = Math.min(currentPage * pageSize, employees.length);

	return (
		<main className="space-y-4">
			<DialogDocumentDetailView />
			{/* page title */}
			<div className="mx-auto max-w-350 space-y-6 my-2">
				<div>
					<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
						Document
					</p>
					<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
						Document Verification
					</h1>
				</div>
			</div>
			{/* Cards */}
			<div className="grid grid-cols-5 gap-2">
				{dashboardCardList.map((item) => (
					<DashboardCard key={item._id} item={item} />
				))}
			</div>
			{/* search and filter */}
			<Card>
				<CardContent className="space-y-4">
					<div className="flex flex-wrap gap-2">
						<div className="flex-1 space-y-2 min-w-60">
							<Label>Search HR Code / Name / PP No.</Label>
							<Input placeholder="Search..." />
						</div>
						<div className="space-y-2">
							<Label>Verification Status</Label>
							<Select onValueChange={(value) => console.log(value)} value="All">
								<SelectTrigger className="w-40">
									<SelectValue placeholder="Select status" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="All">All</SelectItem>
									<SelectItem value="Full">Full</SelectItem>
									<SelectItem value="Partial">Partial</SelectItem>
									<SelectItem value="Blocked">Blocked</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="space-y-2">
							<Label>Document Type.</Label>
							<Select onValueChange={(value) => console.log(value)} value="all">
								<SelectTrigger className="w-40">
									<SelectValue placeholder="Select status" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="all">All Docs</SelectItem>
									<SelectItem value="passport">Passport</SelectItem>
									<SelectItem value="qid/rp">QID / RP</SelectItem>
									<SelectItem value="photo">Photo</SelectItem>
									<SelectItem value="health-card">Health Card</SelectItem>
									<SelectItem value="gate-pass">Gate Pass</SelectItem>
									<SelectItem value="wci-insurance">WCI Insurance</SelectItem>
									<SelectItem value="medical">Medical</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
					<div className="flex justify-between">
						<div className="flex gap-2">
							<Button>Filter</Button>
							<Button variant={"outline"}>Reset</Button>
						</div>
						<Button>Export Doc Status</Button>
					</div>
				</CardContent>
			</Card>
			<Card>
				<CardHeader className="flex flex-row items-start justify-between gap-4">
					<div>
						<CardTitle>Document Status Matrix</CardTitle>
						<CardDescription>
							Each column represents a document type. ✓ Verified • ⚑ Expiring •
							✗ Missing or Expired • — Not Required
						</CardDescription>
					</div>
					<div className="flex items-center gap-2">
						<Label className="text-xs text-muted-foreground whitespace-nowrap">
							Rows per page
						</Label>
						<Select
							value={String(pageSize)}
							onValueChange={handlePageSizeChange}
						>
							<SelectTrigger className="w-20">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{PAGE_SIZE_OPTIONS.map((size) => (
									<SelectItem key={size} value={String(size)}>
										{size}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</CardHeader>
				<CardContent className="p-4">
					<div className="w-full overflow-x-auto">
						<Table className="min-w-[1700px]">
							<TableHeader>
								<TableRow>
									<TableHead className="sticky left-0 bg-background z-20">
										HR Code
									</TableHead>
									<TableHead className="sticky left-18 bg-background z-20">
										Full Name
									</TableHead>
									<TableHead>Trade</TableHead>
									<TableHead>Site</TableHead>
									<TableHead className="text-center">Passport</TableHead>
									<TableHead>PP Expiry</TableHead>
									<TableHead className="text-center">QID / RP</TableHead>
									<TableHead>QID Expiry</TableHead>
									<TableHead className="text-center">Photo</TableHead>
									<TableHead className="text-center">Health Card</TableHead>
									<TableHead>HC Expiry</TableHead>
									<TableHead className="text-center">Gate Pass</TableHead>
									<TableHead>GP Expiry</TableHead>
									<TableHead className="text-center">WCI Insurance</TableHead>
									<TableHead>Ins. S/N</TableHead>
									<TableHead>Trade Cert.</TableHead>
									<TableHead className="text-center">Medical</TableHead>
									<TableHead>Overall</TableHead>
									<TableHead>Verified By</TableHead>
									<TableHead className="sticky right-0 bg-background">
										Action
									</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{paginatedEmployees.map((employee) => (
									<TableRow key={employee.hrCode}>
										<TableCell className="sticky left-0 bg-background font-medium">
											{employee.hrCode}
										</TableCell>

										<TableCell className="sticky left-18 bg-background font-medium">
											{employee.fullName}
										</TableCell>

										<TableCell>{employee.trade}</TableCell>
										<TableCell>{employee.site}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.passport} />
										</TableCell>

										<TableCell>{employee.passportExpiry}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.qid} />
										</TableCell>

										<TableCell>{employee.qidExpiry}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.photo} />
										</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.healthCard} />
										</TableCell>

										<TableCell>{employee.healthCardExpiry}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.gatePass} />
										</TableCell>

										<TableCell>{employee.gatePassExpiry}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.insurance} />
										</TableCell>

										<TableCell>{employee.insuranceSN}</TableCell>

										<TableCell>{employee.tradeCertificate}</TableCell>

										<TableCell className="text-center">
											<StatusIcon value={employee.medical} />
										</TableCell>

										<TableCell>
											<span
												className={`rounded-full px-2 py-1 text-xs font-medium ${
													employee.overall === "FULL"
														? "bg-green-100 text-green-700"
														: employee.overall === "PARTIAL"
															? "bg-yellow-100 text-yellow-700"
															: "bg-red-100 text-red-700"
												}`}
											>
												{employee.overall}
											</span>
										</TableCell>

										<TableCell>{employee.verifiedBy}</TableCell>
										<TableCell className="sticky right-0 bg-background">
											<Button variant={"ghost"} onClick={() => onViewClick()}>
												<Eye />
											</Button>
										</TableCell>
									</TableRow>
								))}

								{paginatedEmployees.length === 0 && (
									<TableRow>
										<TableCell
											colSpan={19}
											className="text-center text-muted-foreground py-8"
										>
											No records found.
										</TableCell>
									</TableRow>
								)}
							</TableBody>
						</Table>
					</div>

					{/* pagination controls */}
					<div className="flex flex-wrap items-center justify-between gap-3 pt-4">
						<p className="text-sm text-muted-foreground">
							Showing {rangeStart}–{rangeEnd} of {employees.length} employees
						</p>
						<div className="flex items-center gap-1">
							<Button
								variant="outline"
								size="icon"
								disabled={currentPage === 1}
								onClick={() => goToPage(currentPage - 1)}
							>
								<ChevronLeft className="h-4 w-4" />
							</Button>

							{Array.from({ length: totalPages }, (_, i) => i + 1)
								.filter(
									(page) =>
										page === 1 ||
										page === totalPages ||
										Math.abs(page - currentPage) <= 1,
								)
								.reduce<(number | "ellipsis")[]>((acc, page, idx, arr) => {
									if (idx > 0 && page - (arr[idx - 1] as number) > 1) {
										acc.push("ellipsis");
									}
									acc.push(page);
									return acc;
								}, [])
								.map((page) =>
									page === "ellipsis" ? (
										<span
											key={`ellipsis-${page}`}
											className="px-2 text-sm text-muted-foreground"
										>
											…
										</span>
									) : (
										<Button
											key={page}
											variant={page === currentPage ? "default" : "outline"}
											size="icon"
											onClick={() => goToPage(page)}
										>
											{page}
										</Button>
									),
								)}

							<Button
								variant="outline"
								size="icon"
								disabled={currentPage === totalPages}
								onClick={() => goToPage(currentPage + 1)}
							>
								<ChevronRight className="h-4 w-4" />
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>
		</main>
	);
};

export default DocumentVerification;

const DashboardCard = ({ item }: { item: DashboardCardTypp }) => {
	return (
		<div className="rounded-xl border border-border bg-card/90 p-5 shadow-sm">
			<p className="mt-3 text-3xl font-semibold text-foreground">
				{item.number}
			</p>
			<p className="mt-2 text-sm text-muted-foreground font-mono">
				{item.desc}
			</p>
		</div>
	);
};

const DialogDocumentDetailView = () => {
	const open = useAppSelector((state) => state.doc.isVieweOpen);
	const dispatch = useDispatch();
	const onCloseHandeler = () => dispatch(setDocumentViewVisibility(false));
	const documents = [
		{
			document: "Passport",
			reference: "A04958827",
			issueDate: "—",
			expiryDate: "01-Oct-2032",
			issuedBy: "Bangladesh Govt.",
			days: "2,366",
			status: "Valid",
			uploaded: true,
			verifiedBy: "HR Officer",
		},
		{
			document: "QID / Residency Permit",
			reference: "29205034008",
			issueDate: "28-Feb-2024",
			expiryDate: "28-Feb-2026",
			issuedBy: "MOI Qatar",
			days: "19",
			status: "Expiring",
			uploaded: true,
			verifiedBy: "PRO",
		},
		{
			document: "Employee Photo",
			reference: "—",
			issueDate: "Jan-2026",
			expiryDate: "—",
			issuedBy: "HR",
			days: "—",
			status: "Uploaded",
			uploaded: true,
			verifiedBy: "HR",
		},
		{
			document: "WCI Insurance",
			reference: "1/Q/B01/2025/000334",
			issueDate: "31-Dec-2025",
			expiryDate: "29-Nov-2026",
			issuedBy: "Qatar General",
			days: "294",
			status: "Active",
			uploaded: true,
			verifiedBy: "Admin",
		},
		{
			document: "Gate Pass (MOI)",
			reference: "RL0000100020002",
			issueDate: "—",
			expiryDate: "30-Jun-2026",
			issuedBy: "MOI",
			days: "172",
			status: "Valid",
			uploaded: true,
			verifiedBy: "PRO",
		},
		{
			document: "Health Card",
			reference: "HC00000002",
			issueDate: "—",
			expiryDate: "14-Aug-2026",
			issuedBy: "PHCC",
			days: "220",
			status: "Valid",
			uploaded: true,
			verifiedBy: "Admin",
		},
		{
			document: "Trade Certificate",
			reference: "—",
			issueDate: "—",
			expiryDate: "—",
			issuedBy: "—",
			days: "—",
			status: "N/A – Helper",
			uploaded: false,
			verifiedBy: "—",
		},
		{
			document: "Medical Certificate",
			reference: "—",
			issueDate: "—",
			expiryDate: "—",
			issuedBy: "—",
			days: "—",
			status: "Received",
			uploaded: true,
			verifiedBy: "Admin",
		},
	];

	const getStatusBadge = (status: string) => {
		switch (status) {
			case "Valid":
			case "Active":
			case "Uploaded":
			case "Received":
				return <CheckCircle2 className="mx-auto h-5 w-5 text-green-600" />;

			case "Expiring":
				return <CircleAlert className="text-yellow-500 mx-auto h-5 w-5" />;

			default:
				return <X className="mx-auto h-5 w-5 text-gray-600" />;
		}
	};

	return (
		<Dialog
  open={open}
  onOpenChange={(isOpen) => {
    if (!isOpen) onCloseHandeler();
  }}
>
  <DialogContent className="w-[95vw] max-w-[95vw] sm:max-w-4xl xl:max-w-7xl max-h-[90vh] p-0">
    <DialogHeader className="border-b px-6 py-4">
      <DialogTitle>
        Document Detail View — HR Code: 13008 · MD Shamim
      </DialogTitle>
    </DialogHeader>

    {/* Scrollable Body */}
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <div className="overflow-x-auto rounded-lg border">
        <Table className="min-w-275">
          <TableHeader>
            <TableRow>
              <TableHead>Document</TableHead>
              <TableHead>Reference / Number</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Expiry Date</TableHead>
              <TableHead>Issued By</TableHead>
              <TableHead className="text-center">
                Days to Expiry
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">
                Uploaded
              </TableHead>
              <TableHead>Verified By</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.document}>
                <TableCell className="whitespace-nowrap font-medium">
                  {doc.document}
                </TableCell>

                <TableCell>{doc.reference}</TableCell>
                <TableCell>{doc.issueDate}</TableCell>
                <TableCell>{doc.expiryDate}</TableCell>
                <TableCell>{doc.issuedBy}</TableCell>

                <TableCell className="text-center">
                  {doc.days}
                </TableCell>

                <TableCell>{getStatusBadge(doc.status)}</TableCell>

                <TableCell className="text-center">
                  {doc.uploaded ? "✓" : "—"}
                </TableCell>

                <TableCell>{doc.verifiedBy}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>

    {/* Responsive Footer */}
    <div className="flex flex-col gap-2 border-t p-4 sm:flex-row sm:flex-wrap sm:justify-start">
      <Button className="w-full sm:w-auto">
        Mark as Verified
      </Button>

      <Button variant="secondary" className="w-full sm:w-auto">
        Upload Document
      </Button>

      <Button variant="secondary" className="w-full sm:w-auto">
        Flag for Review
      </Button>

      <Button variant="secondary" className="w-full sm:w-auto">
        QID Renewal Alert
      </Button>
    </div>
  </DialogContent>
</Dialog>
	);
};
