import { Card } from "@/components/ui/card";

const SummaryCards = () => {
	return (
		<div className="flex gap-4">
			{SummeryCardList.map((item) => (
				<SummeryCard key={item.title} title={item.title} value={item.value} />
			))}
		</div>
	);
};

export default SummaryCards;

type CardPropsType = {
	title: string;
	value: string | number;
};

function SummeryCard(item: CardPropsType) {
	return (
		<Card className="py-4 flex-1 px-4">
			<div className="space-y-3">
				<h1 className="text-4xl font-bold text-primary">{item.value}</h1>
				<p className="text-xs uppercase text-muted-foreground/80 font-mono">{item.title}</p>
			</div>
		</Card>
	);
}

const SummeryCardList: CardPropsType[] = [
	{
		value: 8,
		title: "Visa In Progress",
	},
	{
		value: 3,
		title: "Awaiting Entry Permit",
	},
	{
		value: 2,
		title: "Ticket Issued",
	},
	{
		value: 4,
		title: "Arrived in Qatar",
	},
	{
		value: 517,
		title: "Total Visa Quota (Active) MOI sponsored list",
	},
	
];
