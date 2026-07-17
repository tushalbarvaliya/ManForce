import { ArrowLeft, CheckCircle2, CircleAlert, X } from "lucide-react";
import { useDispatch } from "react-redux";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useAppSelector } from "@/store/store";
import { setDocumentViewVisibility } from "./store/mobilization-slice";
import { useNavigate } from "@tanstack/react-router";

const DialogDocumentDetailView = () => {
	const open = useAppSelector((state) => state.doc.isVieweOpen);
	const navigate = useNavigate();
	const onCloseHandeler = () => navigate({to:".."});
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
		<main>
			{/* page title */}
			<div className="mx-auto max-w-350 space-y-6 my-2">
				<div>
					<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase flex gap-2 cursor-pointer" onClick={()=>onCloseHandeler()}>
						<ArrowLeft className="h-4 w-4"/>Back
					</p>
					<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
						HR Code: 13008 - MD Shamim
					</h1>
				</div>
			</div>
			<div className="max-h-[90vh] p-0 bg-background">
				{/* Scrollable Body */}
				<div className="flex-1 overflow-y-auto">
					<div className="overflow-x-auto rounded-lg border">
						<Table >
							<TableHeader>
								<TableRow>
									<TableHead>Document</TableHead>
									<TableHead>Reference / Number</TableHead>
									<TableHead>Issue Date</TableHead>
									<TableHead>Expiry Date</TableHead>
									<TableHead>Issued By</TableHead>
									<TableHead className="text-center">Days to Expiry</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="text-center">Uploaded</TableHead>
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

										<TableCell className="text-center">{doc.days}</TableCell>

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
					<Button className="w-full sm:w-auto">Mark as Verified</Button>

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
			</div>
		</main>
	);
};

export default DialogDocumentDetailView;
