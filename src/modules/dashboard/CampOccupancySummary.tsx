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

type CampOccupancySummaryListType = {
	Camp: string;
	Workers: number;
	Staff: number;
	IdleBeds: number;
};
const CampOccupancySummaryList: CampOccupancySummaryListType[] = [
	{
		Camp: "Camp 1",
		Workers: 316,
		Staff: 38,
		IdleBeds: 11,
	},
	{
		Camp: "Camp 2",
		Workers: 217,
		Staff: 4,
		IdleBeds: 30,
	},
	{
		Camp: "Camp 3",
		Workers: 538,
		Staff: 5,
		IdleBeds: 23,
	},
	{
		Camp: "Camp 4",
		Workers: 350,
		Staff: 2,
		IdleBeds: 16,
	},
	{
		Camp: "Camp 5",
		Workers: 275,
		Staff: 3,
		IdleBeds: 197,
	},
	{
		Camp: "Camp Female",
		Workers: 66,
		Staff: 1,
		IdleBeds: 19,
	},
	{
		Camp: "Camp ABC",
		Workers: 431,
		Staff: 1,
		IdleBeds: 0,
	},
];

const CampOccupancySummary = () => {
	return (
		<div className="lg:col-span-1 col-span-2">
			<SectionTitle>Camp Occupancy Summary</SectionTitle>
			<Table className="border-2 ">
				<TableHeader className="bg-muted/60">
					<TableRow>
						<TableHead>Camp</TableHead>
						<TableHead>Workers</TableHead>
						<TableHead>Staff</TableHead>
						<TableHead>Idle Beds</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{CampOccupancySummaryList.map((item) => (
						<TableRow key={item.Camp}>
							<TableCell>{item.Camp}</TableCell>
							<TableCell>{item.Workers}</TableCell>
							<TableCell>{item.Staff}</TableCell>
							<TableCell>{item.IdleBeds}</TableCell>
						</TableRow>
					))}
				</TableBody>
				<TableFooter>
					<TableRow>
						<TableCell>Total</TableCell>
						<TableCell>2,380</TableCell>
						<TableCell>54</TableCell>
						<TableCell>296</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</div>
	);
};

export default CampOccupancySummary;
