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

const CampwiseOccupancySummary = () => {
	return (
		<div>
			<SectionTitle>Camp-wise Occupancy Summary — February 2026</SectionTitle>
			<Table>
				<TableHeader className="bg-muted/60 ">
					<TableRow>
						<TableHead>Camp / Location</TableHead>
						<TableHead>Type</TableHead>
						<TableHead className="whitespace-normal">Total Capacity</TableHead>
						<TableHead className="whitespace-normal">Current Occupants</TableHead>
						<TableHead>Idle Beds</TableHead>
						<TableHead>Occupancy %</TableHead>
						<TableHead>MF Workers</TableHead>
						<TableHead className="whitespace-normal">Vendor Workers</TableHead>
						<TableHead className="whitespace-normal">Camp Staff</TableHead>
						<TableHead className="whitespace-normal">Food Rate (QR/day)</TableHead>
						<TableHead className="whitespace-normal">Accom. Rate (QR/day)</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{campData.map((item) => (
						<TableRow key={item.camp}>
							<TableCell>{item.camp}</TableCell>
							<TableCell>{item.type}</TableCell>
							<TableCell>{item.totalCapacity}</TableCell>
							<TableCell>{item.currentOccupants}</TableCell>
							<TableCell>{item.idleBeds}</TableCell>
							<TableCell>{item.occupancy}</TableCell>
							<TableCell>{item.mfWorkers}</TableCell>
							<TableCell>{item.vendorWorkers}</TableCell>
							<TableCell>{item.campStaff}</TableCell>
							<TableCell>{item.foodRate}</TableCell>
							<TableCell>{item.accommodationRate}</TableCell>
							<TableCell>{item.status}</TableCell>
						</TableRow>
					))}
				</TableBody>
				<TableFooter>
					<TableRow>
						<TableCell>Total</TableCell>
						<TableCell></TableCell>
						<TableCell>2,530</TableCell>
						<TableCell>2,234</TableCell>
						<TableCell>296</TableCell>
						<TableCell>88%</TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
						<TableCell>54</TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</div>
	);
};

export default CampwiseOccupancySummary;

const campData = [
	{
		camp: "LGC 52",
		type: "MF Managed",
		totalCapacity: 363,
		currentOccupants: 355,
		idleBeds: 8,
		occupancy: 98,
		mfWorkers: 91,
		vendorWorkers: 218,
		campStaff: 12,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Near Full",
	},
	{
		camp: "RLC",
		type: "MF Managed",
		totalCapacity: 340,
		currentOccupants: 339,
		idleBeds: 1,
		occupancy: 100,
		mfWorkers: 182,
		vendorWorkers: 157,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Full",
	},
	{
		camp: "Camp 49",
		type: "MF Managed",
		totalCapacity: 550,
		currentOccupants: 499,
		idleBeds: 51,
		occupancy: 91,
		mfWorkers: 27,
		vendorWorkers: 472,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "Camp 49 B7",
		type: "MF Managed",
		totalCapacity: 500,
		currentOccupants: 494,
		idleBeds: 6,
		occupancy: 99,
		mfWorkers: 6,
		vendorWorkers: 488,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Near Full",
	},
	{
		camp: "Camp 45",
		type: "MF Managed",
		totalCapacity: 200,
		currentOccupants: 173,
		idleBeds: 27,
		occupancy: 87,
		mfWorkers: 1,
		vendorWorkers: 172,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "Camp 41",
		type: "MF Managed",
		totalCapacity: 140,
		currentOccupants: 132,
		idleBeds: 8,
		occupancy: 94,
		mfWorkers: 0,
		vendorWorkers: 132,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "Camp 37",
		type: "MF Managed",
		totalCapacity: 100,
		currentOccupants: 92,
		idleBeds: 8,
		occupancy: 92,
		mfWorkers: 23,
		vendorWorkers: 69,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "Al Khor",
		type: "External",
		totalCapacity: 30,
		currentOccupants: 26,
		idleBeds: 4,
		occupancy: 87,
		mfWorkers: 20,
		vendorWorkers: 6,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Normal",
	},
	{
		camp: "DKN",
		type: "External",
		totalCapacity: 40,
		currentOccupants: 35,
		idleBeds: 5,
		occupancy: 88,
		mfWorkers: 23,
		vendorWorkers: 12,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "DRY",
		type: "External",
		totalCapacity: 60,
		currentOccupants: 53,
		idleBeds: 7,
		occupancy: 88,
		mfWorkers: 41,
		vendorWorkers: 12,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "High",
	},
	{
		camp: "MIC",
		type: "External",
		totalCapacity: 2,
		currentOccupants: 1,
		idleBeds: 1,
		occupancy: 50,
		mfWorkers: 0,
		vendorWorkers: 1,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Normal",
	},
	{
		camp: "TR RLC",
		type: "Transit",
		totalCapacity: 20,
		currentOccupants: 14,
		idleBeds: 6,
		occupancy: 70,
		mfWorkers: 12,
		vendorWorkers: 2,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Transit",
	},
	{
		camp: "Umbirka",
		type: "External",
		totalCapacity: 12,
		currentOccupants: 10,
		idleBeds: 2,
		occupancy: 83,
		mfWorkers: 6,
		vendorWorkers: 4,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Normal",
	},
	{
		camp: "Amwaj",
		type: "External",
		totalCapacity: 10,
		currentOccupants: 6,
		idleBeds: 4,
		occupancy: 60,
		mfWorkers: 3,
		vendorWorkers: 3,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Normal",
	},
	{
		camp: "Staff Acc",
		type: "Staff Only",
		totalCapacity: 5,
		currentOccupants: 2,
		idleBeds: 3,
		occupancy: 40,
		mfWorkers: 0,
		vendorWorkers: 2,
		campStaff: null,
		foodRate: null,
		accommodationRate: null,
		status: "Normal",
	},
	{
		camp: "ING Al Khor",
		type: "External",
		totalCapacity: 5,
		currentOccupants: 3,
		idleBeds: 2,
		occupancy: 60,
		mfWorkers: 1,
		vendorWorkers: 2,
		campStaff: null,
		foodRate: 10,
		accommodationRate: 7.3,
		status: "Normal",
	},
	{
		camp: "Alatiya",
		type: "External",
		totalCapacity: 5,
		currentOccupants: 0,
		idleBeds: 5,
		occupancy: 0,
		mfWorkers: 0,
		vendorWorkers: 0,
		campStaff: null,
		foodRate: null,
		accommodationRate: null,
		status: "Empty",
	},
];
