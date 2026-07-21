import { SectionTitle } from "@/components/system/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setVisaDocumentViewVisibility } from "../store/visa-document-slice";

type DocumentRecord = {
	document: string;
	referenceNumber: string;
	issueDate: string;
	expiryDate: string;
	issuedBy: string;
	daysToExpiry: string;
	status: string;
	uploaded: string;
	verifiedBy: string;
};

const documentRecords: DocumentRecord[] = [
	{
		document: "Passport",
		referenceNumber: "A04958827",
		issueDate: "—",
		expiryDate: "01-Oct-2032",
		issuedBy: "Bangladesh Govt.",
		daysToExpiry: "2,366",
		status: "✓ Valid",
		uploaded: "✓",
		verifiedBy: "HR Officer",
	},
	{
		document: "QID / Residency Permit",
		referenceNumber: "29205034008",
		issueDate: "28-Feb-2024",
		expiryDate: "28-Feb-2026",
		issuedBy: "MOI Qatar",
		daysToExpiry: "19",
		status: "⚑ EXPIRING",
		uploaded: "✓",
		verifiedBy: "PRO",
	},
	{
		document: "Employee Photo",
		referenceNumber: "—",
		issueDate: "Jan-2026",
		expiryDate: "—",
		issuedBy: "HR",
		daysToExpiry: "—",
		status: "✓ Uploaded",
		uploaded: "✓",
		verifiedBy: "HR",
	},
	{
		document: "WCI Insurance",
		referenceNumber: "1/Q/B01/2025/000334",
		issueDate: "31-Dec-2025",
		expiryDate: "29-Nov-2026",
		issuedBy: "Qatar General",
		daysToExpiry: "294",
		status: "✓ Active",
		uploaded: "✓",
		verifiedBy: "Admin",
	},
	{
		document: "Gate Pass (MOI)",
		referenceNumber: "RL0000100020002",
		issueDate: "—",
		expiryDate: "30-Jun-2026",
		issuedBy: "MOI",
		daysToExpiry: "172",
		status: "✓ Valid",
		uploaded: "✓",
		verifiedBy: "PRO",
	},
	{
		document: "Health Card",
		referenceNumber: "HC00000002",
		issueDate: "—",
		expiryDate: "14-Aug-2026",
		issuedBy: "PHCC",
		daysToExpiry: "220",
		status: "✓ Valid",
		uploaded: "✓",
		verifiedBy: "Admin",
	},
	{
		document: "Trade Certificate",
		referenceNumber: "—",
		issueDate: "—",
		expiryDate: "—",
		issuedBy: "—",
		daysToExpiry: "—",
		status: "N/A – Helper",
		uploaded: "—",
		verifiedBy: "—",
	},
	{
		document: "Medical Certificate",
		referenceNumber: "—",
		issueDate: "—",
		expiryDate: "—",
		issuedBy: "—",
		daysToExpiry: "—",
		status: "✓ Received",
		uploaded: "✓",
		verifiedBy: "Admin",
	},
];

const DocumentViewModal = () => {
	const open = useAppSelector((state) => state.visaDocument.isViewOpen);
	const dispatch = useAppDispatch();
	const onClose = () => dispatch(setVisaDocumentViewVisibility(false));

	return (
		<Dialog open={open} onOpenChange={(next) => !next && onClose()}>
			<DialogContent className="w-[95vw] lg:min-w-5xl max-w-5xl max-h-[90vh] p-6 overflow-hidden">
				<DialogHeader>
					<DialogTitle asChild>
						<SectionTitle>
							Document Detail View — HR Code: 13008 · MD Shamim
						</SectionTitle>
					</DialogTitle>
				</DialogHeader>
				<Card className="py-0 overflow-hidden">
					<CardContent className="p-0">
						<div className="w-full overflow-auto max-h-[70vh]">
							<Table className="min-w-275">
								<TableHeader className="bg-muted/60">
									<TableRow>
										<TableHead>Document</TableHead>
										<TableHead>Reference / Number</TableHead>
										<TableHead>Issue Date</TableHead>
										<TableHead>Expiry Date</TableHead>
										<TableHead>Issued By</TableHead>
										<TableHead>Days to Expiry</TableHead>
										<TableHead>Status</TableHead>
										<TableHead>Uploaded</TableHead>
										<TableHead>Verified By</TableHead>
									</TableRow>
								</TableHeader>

								<TableBody>
									{documentRecords.map((record) => (
										<TableRow key={record.document}>
											<TableCell className="font-medium">
												{record.document}
											</TableCell>
											<TableCell>{record.referenceNumber}</TableCell>
											<TableCell>{record.issueDate}</TableCell>
											<TableCell>{record.expiryDate}</TableCell>
											<TableCell>{record.issuedBy}</TableCell>
											<TableCell>{record.daysToExpiry}</TableCell>
											<TableCell>{record.status}</TableCell>
											<TableCell>{record.uploaded}</TableCell>
											<TableCell>{record.verifiedBy}</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</CardContent>
				</Card>
				<DialogFooter className="mt-6 flex flex-col gap-2 border-t pt-4 sm:flex-row sm:justify-end">
					<Button variant="default">Mark as Verified</Button>

					<Button variant="secondary">Upload Document</Button>

					<Button variant="outline">Flag for Review</Button>

					<Button variant="destructive">QID Renewal Alert</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default DocumentViewModal;
