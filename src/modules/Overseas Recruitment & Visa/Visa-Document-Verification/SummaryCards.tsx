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
		value: 34,
		title: "Total in Pipeline",
	},
	{
		value: 26,
		title: "Fully Verified",
	},
	{
		value: 5,
		title: "Partially Verified",
	},
	{
		value: 3,
		title: "Docs Missing",
	},
	{
		value: 14,
		title: "QID Expiry Alert",
	},
	
];
