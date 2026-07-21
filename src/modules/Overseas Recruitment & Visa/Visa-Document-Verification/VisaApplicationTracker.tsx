import { Eye } from "lucide-react";

import { SectionTitle } from "@/components/system/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useAppDispatch } from "@/store/store";
import { setVisaDocumentViewVisibility } from "./store/visa-document-slice";

type DocumentStatus = {
	hrCode: string;
	fullName: string;
	trade: string;
	site: string;
	passport: string;
	passportExpiry: string;
	qidRp: string;
	qidExpiry: string;
	photo: string;
	healthCard: string;
	healthCardExpiry: string;
	gatePass: string;
	gatePassExpiry: string;
	wciInsurance: string;
	insuranceSerialNo: string;
	tradeCertificate: string;
	medical: string;
	overall: string;
	verifiedBy: string;
};

const documentStatusData: DocumentStatus[] = [
	{
		hrCode: "13008",
		fullName: "MD Shamim",
		trade: "Helper",
		site: "PINTU",
		passport: "✓",
		passportExpiry: "01-Oct-32",
		qidRp: "✓",
		qidExpiry: "28-Feb-26",
		photo: "✓",
		healthCard: "✓",
		healthCardExpiry: "—",
		gatePass: "✓",
		gatePassExpiry: "30-Jun-26",
		wciInsurance: "✓",
		insuranceSerialNo: "1512",
		tradeCertificate: "—",
		medical: "✓",
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "13030",
		fullName: "Abdullah Al Mamun",
		trade: "Helper",
		site: "PINTU",
		passport: "✓",
		passportExpiry: "07-Dec-31",
		qidRp: "✓",
		qidExpiry: "01-Apr-26",
		photo: "✓",
		healthCard: "✓",
		healthCardExpiry: "—",
		gatePass: "✓",
		gatePassExpiry: "—",
		wciInsurance: "✗",
		insuranceSerialNo: "—",
		tradeCertificate: "—",
		medical: "✓",
		overall: "PARTIAL",
		verifiedBy: "Pending",
	},
	{
		hrCode: "3901",
		fullName: "Sonu Kumar Patel",
		trade: "Rigger",
		site: "PINTU",
		passport: "✓",
		passportExpiry: "09-Jun-33",
		qidRp: "✓",
		qidExpiry: "14-May-26",
		photo: "✓",
		healthCard: "✓",
		healthCardExpiry: "—",
		gatePass: "✓",
		gatePassExpiry: "—",
		wciInsurance: "✓",
		insuranceSerialNo: "40",
		tradeCertificate: "✓ TUV.S",
		medical: "✓",
		overall: "FULL",
		verifiedBy: "HR Officer",
	},
	{
		hrCode: "NEW-002",
		fullName: "Sumon Ahmed",
		trade: "Carpenter",
		site: "ABC",
		passport: "✓",
		passportExpiry: "08-Sep-29",
		qidRp: "✗",
		qidExpiry: "—",
		photo: "✓",
		healthCard: "✗",
		healthCardExpiry: "—",
		gatePass: "✗",
		gatePassExpiry: "—",
		wciInsurance: "✗",
		insuranceSerialNo: "—",
		tradeCertificate: "—",
		medical: "✗",
		overall: "BLOCKED",
		verifiedBy: "—",
	},
];

const DocumentStatusMatrixTable = () => {
	const dispatch = useAppDispatch();
	const onButtonClick = () => dispatch(setVisaDocumentViewVisibility(true));
	return (
		<>
			<SectionTitle>Document Status Matrix</SectionTitle>

			<Card className="py-0">
				<CardContent className="p-0">
					<div className="overflow-x-auto">
						<Table className="min-w-[2200px]">
							<TableHeader className="bg-muted/60">
								<TableRow>
									<TableHead>HR Code</TableHead>
									<TableHead>Full Name</TableHead>
									<TableHead>Trade</TableHead>
									<TableHead>Site</TableHead>
									<TableHead>Passport</TableHead>
									<TableHead>PP Expiry</TableHead>
									<TableHead>QID / RP</TableHead>
									<TableHead>QID Expiry</TableHead>
									<TableHead>Photo</TableHead>
									<TableHead>Health Card</TableHead>
									<TableHead>HC Expiry</TableHead>
									<TableHead>Gate Pass</TableHead>
									<TableHead>GP Expiry</TableHead>
									<TableHead>WCI Insurance</TableHead>
									<TableHead>Ins. S/N</TableHead>
									<TableHead>Trade Cert.</TableHead>
									<TableHead>Medical</TableHead>
									<TableHead>Overall</TableHead>
									<TableHead>Verified By</TableHead>
									<TableHead className="sticky right-0 bg-background">
										Action
									</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{documentStatusData.map((employee) => (
									<TableRow key={employee.hrCode}>
										<TableCell className="font-medium">
											{employee.hrCode}
										</TableCell>
										<TableCell>{employee.fullName}</TableCell>
										<TableCell>{employee.trade}</TableCell>
										<TableCell>{employee.site}</TableCell>
										<TableCell>{employee.passport}</TableCell>
										<TableCell>{employee.passportExpiry}</TableCell>
										<TableCell>{employee.qidRp}</TableCell>
										<TableCell>{employee.qidExpiry}</TableCell>
										<TableCell>{employee.photo}</TableCell>
										<TableCell>{employee.healthCard}</TableCell>
										<TableCell>{employee.healthCardExpiry}</TableCell>
										<TableCell>{employee.gatePass}</TableCell>
										<TableCell>{employee.gatePassExpiry}</TableCell>
										<TableCell>{employee.wciInsurance}</TableCell>
										<TableCell>{employee.insuranceSerialNo}</TableCell>
										<TableCell>{employee.tradeCertificate}</TableCell>
										<TableCell>{employee.medical}</TableCell>
										<TableCell>{employee.overall}</TableCell>
										<TableCell>{employee.verifiedBy}</TableCell>
										<TableCell className="sticky right-0 bg-background">
											<Button onClick={() => onButtonClick()}>
												<Eye />
											</Button>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</CardContent>
			</Card>
		</>
	);
};

export default DocumentStatusMatrixTable;
