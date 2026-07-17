import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

interface DashboardCardTypp {
	_id: number;
	title: string;
	number: string;
	desc: string;
}

const dashboardCard: DashboardCardTypp[] = [
	{
		_id: 1,
		title: "Workers",
		number: "3",
		desc: "Total workforce tracked in the system.",
	},
	{
		_id: 2,
		title: "Approved",
		number: "1",
		desc: "Workers ready for deployment.",
	},
	{
		_id: 3,
		title: "Pending",
		number: "1",
		desc: "Candidates awaiting review.",
	},
	{
		_id: 4,
		title: "Rejected",
		number: "1",
		desc: "Profiles removed from active sourcing.",
	},
];

const WorkerV2 = () => {
	return (
		<main>
			{/* page title */}
			<div className="mx-auto max-w-350 space-y-6">
				<div>
					<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
						Workforce
					</p>
					<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
						Worker Management
					</h1>
				</div>
			</div>

			{/* states of worker list */}
			<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
				{dashboardCard.map((item) => (
					<DashboardCard key={item._id} item={item} />
				))}
			</div>

			{/* worker profile list */}
			<Card className="mt-4">
				<CardHeader className="border-b border-border pb-4">
					<div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
						<div>
							<CardTitle className="text-2xl font-semibold tracking-tight">
								Worker profiles
							</CardTitle>
							<CardDescription>
								Browse, inspect, and manage your worker pipeline.
							</CardDescription>
						</div>
						<div className="flex flex-wrap gap-2">
							<Button onClick={() => null}>
								<Plus />
								Add workers
							</Button>
							<Button variant="outline">
								<Download />
								Export data
							</Button>
						</div>
					</div>
					<div className="text-sm text-muted-foreground">
						3 of 5 workers shown
					</div>
				</CardHeader>
			</Card>
		</main>
	);
};

export default WorkerV2;

const DashboardCard = ({ item }: { item: DashboardCardTypp }) => {
	return (
		<div className="rounded-xl border border-border bg-card/90 p-5 shadow-sm">
			<p className="text-sm font-medium text-muted-foreground">{item.title}</p>
			<p className="mt-3 text-3xl font-semibold text-foreground">
				{item.number}
			</p>
			<p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
		</div>
	);
};
