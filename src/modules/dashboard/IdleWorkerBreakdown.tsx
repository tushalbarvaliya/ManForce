import { SectionTitle } from "@/components/system/SectionTitle";
import {
	Table,
	TableBody,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

type IdleWorkerBreakdownListType = {
	StatusCode: string;
	Reason: string;
	Deployed: number;
	NotDeployed: string;
	Total: number;
};
const IdleWorkerBreakdownList: IdleWorkerBreakdownListType[] = [
	{
		StatusCode: "NJ",
		Reason: "No Job Assigned",
		Deployed: 0,
		NotDeployed: "39",
		Total: 39,
	},
	{
		StatusCode: "TT",
		Reason: "Trade Test",
		Deployed: 27,
		NotDeployed: "0 (wait)",
		Total: 55,
	},
	{
		StatusCode: "IU",
		Reason: "Safety Induction",
		Deployed: 19,
		NotDeployed: "1",
		Total: 20,
	},
	{
		StatusCode: "A1",
		Reason: "Absent",
		Deployed: 9,
		NotDeployed: "0",
		Total: 12,
	},
	{ StatusCode: "SK", Reason: "Sick", Deployed: 9, NotDeployed: "0", Total: 9 },
	{
		StatusCode: "GH",
		Reason: "Go Home / Leave",
		Deployed: 0,
		NotDeployed: "8",
		Total: 8,
	},
	{
		StatusCode: "SH",
		Reason: "Site Holiday",
		Deployed: 6,
		NotDeployed: "0",
		Total: 6,
	},
	{
		StatusCode: "BC",
		Reason: "By Company",
		Deployed: 6,
		NotDeployed: "0",
		Total: 6,
	},
];

const IdleWorkerBreakdown = () => {
	return (
		<div className="col-span-2">
			<SectionTitle>Idle Worker Breakdown</SectionTitle>
			<Table className="border-2 ">
				<TableHeader className="bg-muted/60">
					<TableRow>
						<TableHead>Status Code</TableHead>
						<TableHead>Reason</TableHead>
						<TableHead>Deployed</TableHead>
						<TableHead>Not Deployed</TableHead>
						<TableHead>Total</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{IdleWorkerBreakdownList.map((item) => (
						<TableRow key={item.StatusCode}>
							<TableCell>{item.StatusCode}</TableCell>
							<TableCell>{item.Reason}</TableCell>
							<TableCell>{item.Deployed}</TableCell>
							<TableCell>{item.NotDeployed}</TableCell>
							<TableCell>{item.Total}</TableCell>
						</TableRow>
					))}
				</TableBody>
				<TableFooter>
					<TableRow>
						<TableCell colSpan={3}></TableCell>
						<TableCell className="text-right">Grand Total</TableCell>
						<TableCell>155 + 53</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</div>
	);
};

export default IdleWorkerBreakdown;
