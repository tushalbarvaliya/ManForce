const AlertNotification = () => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
			{SystemAlertsCardPropsList.map((item) => (
				<SystemAlertsCard
					key={item.title}
					title={item.title}
					desc={item.desc}
				/>
			))}
		</div>
	);
};

export default AlertNotification;

import { TriangleAlert } from "lucide-react";

const SystemAlertsCardPropsList: SystemAlertsCardProps[] = [
	{
		title: "Camp 49",
		desc: "Near full capacity — 499 occupied. Monitor intake.",
	},
	{
		title: "Camp 5 (internal)",
		desc: "197 idle beds — consider for incoming mobilization batch.",
	},
	{
		title: "LGC 52",
		desc: "355 workers across 12 companies — coordination required for check-out scheduling..",
	},
	{
		title: "TR RLC",
		desc: "Transit accommodation — 14 workers. Confirm onward placement.",
	},
	{
		title: "3 workers",
		desc: "Camp check-out overdue — Date To passed, no new camp recorded.",
	},
	{
		title: "Induction",
		desc: "Camp Y9 induction sheet for 14 workers pending digital upload.",
	},
];

type SystemAlertsCardProps = {
	title: string;
	desc: string;
};

function SystemAlertsCard(item: SystemAlertsCardProps) {
	return (
		<div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-4  shadow-sm">
			<p className="text-xs ml-3 flex items-center gap-2">
				<TriangleAlert className="h-4 w-4" />
				<span className="font-bold">{item.title}</span>: {item.desc}
			</p>
		</div>
	);
}
