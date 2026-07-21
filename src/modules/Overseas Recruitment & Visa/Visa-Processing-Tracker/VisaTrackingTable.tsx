import { SectionTitle } from "@/components/system/SectionTitle";
import { Card, CardContent } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type VisaTracking = {
	hrCode: string;
	fullName: string;
	nationality: string;
	trade: string;
	site: string;
	visaQidNo: string;
	visaType: string;
	entryPermit: string;
	attestation: string;
	ticketIssued: string;
	arrivalDate: string;
	qidExpiry: string;
	passportExpiry: string;
	overstayDays: string;
	stage: string;
	proAction: string;
};

const visaTrackingData: VisaTracking[] = [
	{
		hrCode: "15342",
		fullName: "Jean K. Lansang",
		nationality: "Philippines",
		trade: "Asst. Sec.",
		site: "ABC",
		visaQidNo: "29205034008",
		visaType: "Work Permit",
		entryPermit: "✓ Issued",
		attestation: "✓ Done",
		ticketIssued: "✓ Issued",
		arrivalDate: "31-Dec-2025",
		qidExpiry: "10-Jan-2026",
		passportExpiry: "11-Nov-2033",
		overstayDays: "0",
		stage: "Arrived",
		proAction: "Renew QID",
	},
	{
		hrCode: "13008",
		fullName: "MD Shamim",
		nationality: "Bangladesh",
		trade: "Helper",
		site: "PINTU",
		visaQidNo: "29205034008",
		visaType: "Work Permit",
		entryPermit: "✓ Issued",
		attestation: "✓ Done",
		ticketIssued: "✓ Issued",
		arrivalDate: "01-Feb-2026",
		qidExpiry: "28-Feb-2026",
		passportExpiry: "01-Oct-2032",
		overstayDays: "0",
		stage: "Arrived",
		proAction: "—",
	},
	{
		hrCode: "NEW-001",
		fullName: "Rajkumar Thapa",
		nationality: "Nepal",
		trade: "Rigger",
		site: "PINTU",
		visaQidNo: "—",
		visaType: "Work Permit",
		entryPermit: "Pending MOI",
		attestation: "✓ Done",
		ticketIssued: "—",
		arrivalDate: "—",
		qidExpiry: "—",
		passportExpiry: "15-Mar-2030",
		overstayDays: "—",
		stage: "Entry Permit",
		proAction: "Follow up MOI",
	},
	{
		hrCode: "NEW-002",
		fullName: "Sumon Ahmed Miah",
		nationality: "Bangladesh",
		trade: "Carpenter",
		site: "ABC",
		visaQidNo: "—",
		visaType: "Work Permit",
		entryPermit: "Not Started",
		attestation: "In Process",
		ticketIssued: "—",
		arrivalDate: "—",
		qidExpiry: "—",
		passportExpiry: "08-Sep-2029",
		overstayDays: "—",
		stage: "Attestation",
		proAction: "Follow up Agency",
	},
];

export function VisaTrackingTable() {
	return (
		<>
			<SectionTitle>Visa Application Tracker</SectionTitle>
			<Card className="py-0">
				<CardContent className="p-0">
					<div className="overflow-x-auto">
						<Table className="min-w-[1800px]">
							<TableHeader className="bg-muted/60">
								<TableRow>
									<TableHead>HR Code</TableHead>
									<TableHead>Full Name</TableHead>
									<TableHead>Nationality</TableHead>
									<TableHead>Trade</TableHead>
									<TableHead>Site</TableHead>
									<TableHead>Visa / QID No.</TableHead>
									<TableHead>Visa Type</TableHead>
									<TableHead>Entry Permit</TableHead>
									<TableHead>Attestation</TableHead>
									<TableHead>Ticket Issued</TableHead>
									<TableHead>Arrival Date</TableHead>
									<TableHead>QID Expiry</TableHead>
									<TableHead>PP Expiry</TableHead>
									<TableHead>Overstay (Days)</TableHead>
									<TableHead>Stage</TableHead>
									<TableHead>PRO Action</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{visaTrackingData.map((employee) => (
									<TableRow key={employee.hrCode}>
										<TableCell className="font-medium">
											{employee.hrCode}
										</TableCell>

										<TableCell>{employee.fullName}</TableCell>
										<TableCell>{employee.nationality}</TableCell>
										<TableCell>{employee.trade}</TableCell>
										<TableCell>{employee.site}</TableCell>
										<TableCell>{employee.visaQidNo}</TableCell>
										<TableCell>{employee.visaType}</TableCell>
										<TableCell>{employee.entryPermit}</TableCell>
										<TableCell>{employee.attestation}</TableCell>
										<TableCell>{employee.ticketIssued}</TableCell>
										<TableCell>{employee.arrivalDate}</TableCell>
										<TableCell>{employee.qidExpiry}</TableCell>
										<TableCell>{employee.passportExpiry}</TableCell>
										<TableCell>{employee.overstayDays}</TableCell>
										<TableCell>{employee.stage}</TableCell>
										<TableCell>{employee.proAction}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</CardContent>
			</Card>
		</>
	);
}
