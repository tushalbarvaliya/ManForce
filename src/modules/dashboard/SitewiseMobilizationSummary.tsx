import { SectionTitle } from "@/components/system/SectionTitle";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";


type SitewiseMobilizationSummaryType = {
	SiteClient: string;
	Present: string;
	Absent: string;
	Total: string;
	AbsentP: string;
	Status: string;
};

const STATUS_STYLES: Record<string, string> = {
	NORMAL: "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
	MONITOR: "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100",
	ACTION: "bg-red-100 text-red-700 border-red-200 hover:bg-red-100",
	IDLE: "bg-muted text-muted-foreground border-muted hover:bg-muted",
};

const SitewiseMobilizationSummaryList: SitewiseMobilizationSummaryType[] = [
	{
		SiteClient: "PINTU",
		Present: "1,769",
		Absent: "42",
		Total: "1,802",
		AbsentP: "2.3%",
		Status: "NORMAL",
	},
	{
		SiteClient: "ARYAN",
		Present: "148",
		Absent: "8",
		Total: "156",
		AbsentP: "5.1%",
		Status: "MONITOR",
	},
	{
		SiteClient: "ABC",
		Present: "245",
		Absent: "0",
		Total: "245",
		AbsentP: "0%",
		Status: "NORMAL",
	},
	{
		SiteClient: "AAA",
		Present: "10",
		Absent: "3",
		Total: "13",
		AbsentP: "23%",
		Status: "ACTION",
	},
	{
		SiteClient: "Undeployed Pool",
		Present: "--",
		Absent: "--",
		Total: "53",
		AbsentP: "--",
		Status: "IDLE",
	},
];

const SitewiseMobilizationSummary = () => {
	return (
		<div>
			<SectionTitle>Site-wise Mobilization Summary</SectionTitle>
			<Table className="border-2 ">
				<TableHeader className="bg-muted/60">
					<TableRow>
						<TableHead>Site / Client</TableHead>
						<TableHead>Present</TableHead>
						<TableHead>Absent</TableHead>
						<TableHead>Total</TableHead>
						<TableHead>Absent %</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{SitewiseMobilizationSummaryList.map((item) => (
						<TableRow key={item.Present}>
							<TableCell>{item.SiteClient}</TableCell>
							<TableCell>{item.Present}</TableCell>
							<TableCell>{item.Absent}</TableCell>
							<TableCell>{item.Total}</TableCell>
							<TableCell>{item.AbsentP}</TableCell>
							<TableCell>
								<Badge
									className={cn(
										"text-[10px] font-medium",
										STATUS_STYLES[item.Status] ?? "bg-muted text-muted-foreground"
									)}
								>
									{item.Status}
								</Badge>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};

export default SitewiseMobilizationSummary;