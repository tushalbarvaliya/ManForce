import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const SearchFilter = () => {
	return (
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
	);
};

export default SearchFilter;
