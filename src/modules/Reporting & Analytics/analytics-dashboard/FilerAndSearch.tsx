import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const FilerAndSearch = () => {
	return (
		<Card className="px-4 ">
			<div className="flex gap-4">
				<div className="space-y-2 ">
					<Label className="uppercase">Period</Label>
					<Select>
						<SelectTrigger className="w-45">
							<SelectValue placeholder="Select a camp" />
						</SelectTrigger>

						<SelectContent>
							<SelectItem value="lgc52">LGC 52</SelectItem>
							<SelectItem value="rlc">RLC</SelectItem>
							<SelectItem value="camp49">Camp 49</SelectItem>
							<SelectItem value="camp45">Camp 45</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div className="space-y-2">
					<Label className="uppercase">Client</Label>
					<Select>
						<SelectTrigger className="w-45">
							<SelectValue placeholder="Select a camp" />
						</SelectTrigger>

						<SelectContent>
							<SelectItem value="lgc52">LGC 52</SelectItem>
							<SelectItem value="rlc">RLC</SelectItem>
							<SelectItem value="camp49">Camp 49</SelectItem>
							<SelectItem value="camp45">Camp 45</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div className="space-y-2">
					<Label className="uppercase">Company / Sponsor</Label>
					<Select>
						<SelectTrigger className="w-45">
							<SelectValue placeholder="Select a camp" />
						</SelectTrigger>

						<SelectContent>
							<SelectItem value="lgc52">LGC 52</SelectItem>
							<SelectItem value="rlc">RLC</SelectItem>
							<SelectItem value="camp49">Camp 49</SelectItem>
							<SelectItem value="camp45">Camp 45</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<Button className="self-end">Apply</Button>
				<Button className="ml-auto self-end">Export Dashboard PDF</Button>
			</div>
		</Card>
	);
};

export default FilerAndSearch;
