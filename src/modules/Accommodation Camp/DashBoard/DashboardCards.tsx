import { Card } from "@/components/ui/card";

type DashboardCardProps = {
	number: string;
	title: string;
	subtitle: string;
};

const DashboardCardList: DashboardCardProps[] = [
	{
		number: "2,234",
		title: "Total Occupants",
		subtitle: "Across all camps",
	},
	{
		number: "296",
		title: "Idle Bed Spaces",
		subtitle: "Available capacity",
	},
	{
		number: "18",
		title: "Active Camps",
		subtitle: "MF managed & client",
	},
	{
		number: "54",
		title: "Camp Staff",
		subtitle: "Non-income workers",
	},
	{
		number: "QAR 1.04M",
		title: "FA Charge (Feb-26)",
		subtitle: "Food + Accommodation",
	},
	{
		number: "4",
		title: "Welfare Issues",
		subtitle: "Open complaints",
	},
];

export default function DashboardCards() {
	return (
		<div className="flex gap-4 flex-wrap">
			{DashboardCardList.map((item) => (
				<DashboardCard
					key={item.number}
					number={item.number}
					title={item.title}
					subtitle={item.subtitle}
				/>
			))}
		</div>
	);
}

function DashboardCard(item: DashboardCardProps) {
	return (
		<Card className="flex-1 min-w-40 flex items-center justify-center">
			<div className="flex flex-col gap-2 px-4">
				<h1 className="text-3xl  font-mono">{item.number}</h1>
				<p className="text-xs font-mono">{item.title}</p>
				<p className="text-xs ">{item.subtitle}</p>
			</div>
		</Card>
	);
}
