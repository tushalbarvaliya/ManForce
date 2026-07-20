import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function PayrollReadinessCard() {
	const ready = 2244;
	const percent = 92;

	const channels = [
		{ label: "Active Pay Channels", value: 2244 },
		{ label: "Cash Salary", value: 18 },
		{ label: "No Channel", value: 2, flagged: true },
	];

	return (
		<Card className="w-full  border-2  rounded-md shadow-none">
			<CardContent className="">
				{/* Header stat */}
				<div className="flex items-baseline justify-between">
					<span className="text-base">Payroll-ready employees</span>
					<span className="text-lg ">{ready.toLocaleString()}</span>
				</div>

				{/* Progress bar */}
				<Progress value={92} className="w-full"></Progress>

				{/* Caption */}
				<p className="mt-2 text-sm italic text-neutral-400">
					{percent}% of active workforce
				</p>

				{/* Divider */}
				<Separator className="my-2" />

				{/* Channel rows */}
				<div className="flex flex-col gap-2">
					{channels.map((row) => (
						<div key={row.label} className="flex items-center justify-between ">
							<span className="flex items-center gap-2 text-md ">
								{row.label}
							</span>
							<span className={`text-md  ${row.flagged ? "text-red-600" : ""}`}>
								{row.value.toLocaleString()}
							</span>
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
