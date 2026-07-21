import { Card } from "@/components/ui/card";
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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type RecruitmentCandidate = {
	hrCode: string;
	fullName: string;
	nationality: string;
	trade: string;
	destinedSite: string;
	reqTrigger: string;
	quotaRef: string;
	attestation: string;
	visaApplication: string;
	entryPermit: string;
	ticketIssued: string;
	arrivalDate: string;
	qidExpiry: string;
	overstayDays: string;
	currentStage: string;
	proAction: string;
};

const candidates: RecruitmentCandidate[] = [
	{
		hrCode: "NEW-BD-01",
		fullName: "Sumon Ahmed",
		nationality: "Bangladesh",
		trade: "Carpenter",
		destinedSite: "ABC",
		reqTrigger: "TRG-B",
		quotaRef: "VQ-BD-2026-01",
		attestation: "In Process",
		visaApplication: "—",
		entryPermit: "—",
		ticketIssued: "—",
		arrivalDate: "—",
		qidExpiry: "—",
		overstayDays: "—",
		currentStage: "Attestation",
		proAction: "Follow up Agency",
	},
	{
		hrCode: "NEW-NP-01",
		fullName: "Rajkumar Thapa",
		nationality: "Nepal",
		trade: "Rigger",
		destinedSite: "PINTU",
		reqTrigger: "TRG-B",
		quotaRef: "VQ-NP-2026-02",
		attestation: "✓ Done",
		visaApplication: "✓ Submitted",
		entryPermit: "Pending MOI",
		ticketIssued: "—",
		arrivalDate: "—",
		qidExpiry: "—",
		overstayDays: "—",
		currentStage: "Entry Permit",
		proAction: "Follow up MOI",
	},
	{
		hrCode: "15342",
		fullName: "Jean K. Lansang",
		nationality: "Philippines",
		trade: "Asst. Sec.",
		destinedSite: "ABC",
		reqTrigger: "TRG-B",
		quotaRef: "—",
		attestation: "✓",
		visaApplication: "✓",
		entryPermit: "✓ Issued",
		ticketIssued: "✓ Issued",
		arrivalDate: "31-Dec-25",
		qidExpiry: "10-Jan-26",
		overstayDays: "⚑ 0",
		currentStage: "Arrived",
		proAction: "Renew QID urgently",
	},
];

const headers = [
	"HR Code",
	"Full Name",
	"Nationality",
	"Trade",
	"Destined Site",
	"Req. Trigger",
	"Quota Ref.",
	"Attestation",
	"Visa Application",
	"Entry Permit",
	"Ticket Issued",
	"Arrival Date",
	"QID Expiry",
	"Overstay Days",
	"Current Stage",
	"PRO Action",
];

export function VisaApplicationTable() {
	return (
		<Card className="py-0 rounded">
			<Table>
				<TableHeader className="bg-muted/60">
					<TableRow>
						{headers.map((header) => (
							<TableHead
								key={header}
								className="whitespace-nowrap font-semibold"
							>
								{header}
							</TableHead>
						))}
					</TableRow>
				</TableHeader>

				<TableBody>
					{candidates.map((candidate) => (
						<TableRow key={candidate.hrCode}>
							<TableCell>{candidate.hrCode}</TableCell>
							<TableCell className="font-medium">
								{candidate.fullName}
							</TableCell>
							<TableCell>{candidate.nationality}</TableCell>
							<TableCell>{candidate.trade}</TableCell>
							<TableCell>{candidate.destinedSite}</TableCell>
							<TableCell>{candidate.reqTrigger}</TableCell>
							<TableCell>{candidate.quotaRef}</TableCell>
							<TableCell>{candidate.attestation}</TableCell>
							<TableCell>{candidate.visaApplication}</TableCell>
							<TableCell>{candidate.entryPermit}</TableCell>
							<TableCell>{candidate.ticketIssued}</TableCell>
							<TableCell>{candidate.arrivalDate}</TableCell>
							<TableCell>{candidate.qidExpiry}</TableCell>
							<TableCell>{candidate.overstayDays}</TableCell>
							<TableCell>{candidate.currentStage}</TableCell>
							<TableCell>{candidate.proAction}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			<Pagination className="mb-3">
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious  />
					</PaginationItem>
					<PaginationItem>
						<PaginationLink >1</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink  isActive>
							2
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink >3</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<PaginationNext  />
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</Card>
	);
}
