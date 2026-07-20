import { Flag, TriangleAlert } from "lucide-react";

import { SectionTitle } from "@/components/system/SectionTitle";

const SystemAlertsCardPropsList: SystemAlertsCardProps[] = [
	{
		title: "QID Expiry",
		desc: "14 employees expiring within 30 days",
	},
	{
		title: "Gate Pass",
		desc: "6 workers at AAA site — no valid gate pass",
	},
	{
		title: "Insurance",
		desc: "5 pending endorsements (WCI)",
	},
	{
		title: "Timesheet",
		desc: "3 workers — no timesheet submitted for January",
	},
	{
		title: "Health Card",
		desc: "9 expired or missing",
	},
	{
		title: "Payroll",
		desc: "2 employees no active pay channel",
	},
];
const SystemAlerts = () => {
	return (
		<div className="lg:col-span-1 col-span-2">
			<SectionTitle icon={Flag}>System Alerts</SectionTitle>
			{/* SystemAlertsCard */}
			<div className="flex flex-col gap-2">
				{SystemAlertsCardPropsList.map((item) => (
					<SystemAlertsCard
						key={item.desc}
						title={item.title}
						desc={item.desc}
					/>
				))}
			</div>
		</div>
	);
};

export default SystemAlerts;

type SystemAlertsCardProps = {
	title: string;
	desc: string;
};

function SystemAlertsCard(item: SystemAlertsCardProps) {
	return (
		<div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-4 shadow-sm">
			<p className="text-xs ml-3 flex items-center gap-2">
				<TriangleAlert className="h-4 w-4" />
				<span className="font-bold">{item.title}</span>: {item.desc}
			</p>
		</div>
	);
}
