import { SectionTitle } from "@/components/system/SectionTitle";
import { Card, CardContent } from "@/components/ui/card";

export default function VisaPipelineCards() {
	return (
		<>
			<SectionTitle>Overseas Recruitment & Visa Pipeline</SectionTitle>
			<div className="flex gap-4 flex-wrap">
				{CardList.map((item) => (
					<Cards key={item.value} title={item.title} value={item.value} />
				))}
			</div>
		</>
	);
}

type CardPropsType = {
	value: number | string;
	title: string;
};

function Cards(item: CardPropsType) {
	return (
		<Card className="min-w-35 flex-1">
			<CardContent className="flex justify-center flex-col items-center">
				<h1 className="text-3xl text-secondary-foreground font-bold">
					{item.value}
				</h1>
				<p className="text-xs whitespace-normal text-center">{item.title}</p>
			</CardContent>
		</Card>
	);
}

const CardList: CardPropsType[] = [
	{
		value: 34,
		title: "Quota Confirmed",
	},
	{
		value: 28,
		title: "Attestation Started",
	},
	{
		value: 22,
		title: "Application Submitted",
	},
	{
		value: 14,
		title: "Entry Permit Issued",
	},
	{
		value: 10,
		title: "Ticket Issued",
	},
	{
		value: 6,
		title: "Departed Origin",
	},
	{
		value: 4,
		title: "Arrived Qatar",
	},
];
