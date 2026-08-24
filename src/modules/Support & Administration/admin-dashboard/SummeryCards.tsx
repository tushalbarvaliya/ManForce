import { SectionTitle } from "@/components/system/SectionTitle";
import { Card } from "@/components/ui/card";

type SummaryMetric = {
	title: string;
	value: string | number;
};

const summaryMetrics: SummaryMetric[] = [
	{
		title: "Sponsored (Active)",
		value: 984,
	},
	{
		title: "Visa Issued (Inside Qatar)",
		value: 517,
	},
	{
		title: "Entry Permits Pending",
		value: 8,
	},
	{
		title: "QID Expiring <30 Days",
		value: 14,
	},
	{
		title: "PP Expiring <30 Days",
		value: 6,
	},
	{
		title: "Overstaying (QID)",
		value: 3,
	},
];

const SummaryCardsSF = () => {
	return (
		<div>
			<SectionTitle>Visa Quota Utilization</SectionTitle>

			<Card className="p-4">
				<div className="divide-y">
					{summaryMetrics.map((item) => (
						<div
							key={item.title}
							className="flex items-center justify-between py-3"
						>
							<span className="text-sm text-muted-foreground">
								{item.title}
							</span>

							<span className="text-sm font-semibold">
								{item.value}
							</span>
						</div>
					))}
				</div>
			</Card>
		</div>
	);
};

export default SummaryCardsSF;