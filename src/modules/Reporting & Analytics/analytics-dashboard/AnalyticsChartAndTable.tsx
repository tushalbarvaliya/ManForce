import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { SectionTitle } from "@/components/system/SectionTitle";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	type ChartConfig,
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

// Use explicit hex colors instead of relying on --chart-1/--chart-2 CSS vars.
// If those vars aren't defined in your globals.css, the lines silently fail to render.
const chartConfig = {
	active: {
		label: "Active",
		color: "#2563eb", // blue
	},
	idle: {
		label: "Idle",
		color: "#f97316", // orange
	},
} satisfies ChartConfig;

const AnalyticsChartAndTable = () => {
	return (
		<div>
			<SectionTitle>Workforce Deployment Trend — 6 Months</SectionTitle>
			<Card>
				<CardHeader>
					<CardTitle className="text-center">
						Workforce Trend (Active vs Idle)
					</CardTitle>
				</CardHeader>

				<CardContent>
					{/* explicit id avoids <style> collisions if this chart renders more than once */}
					<ChartContainer
						id="workforce-trend-chart"
						config={chartConfig}
						className="aspect-auto h-80 w-full"
					>
						<LineChart
							accessibilityLayer
							data={workforceTrend}
							margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
						>
							<CartesianGrid vertical={false} strokeDasharray="6 6" />

							<XAxis
								dataKey="month"
								tickLine={false}
								axisLine={false}
								tickMargin={8}
							/>

							<YAxis
								domain={[1800, 2400]}
								tickLine={false}
								axisLine={false}
								tickMargin={8}
							/>

							<ChartTooltip content={<ChartTooltipContent />} />
							<ChartLegend content={<ChartLegendContent payload={""} />} />

							<Line
								dataKey="active"
								type="monotone"
								stroke="var(--color-active)"
								strokeWidth={3}
								dot={{ r: 5, fill: "var(--color-active)" }}
								activeDot={{ r: 7 }}
								isAnimationActive={false}
							/>

							<Line
								dataKey="idle"
								type="monotone"
								stroke="var(--color-idle)"
								strokeWidth={2.5}
								strokeDasharray="8 5"
								dot={false}
								isAnimationActive={false}
							/>
						</LineChart>
					</ChartContainer>
				</CardContent>
			</Card>

			<SectionTitle>Site Deployment Summary — Jan 2026</SectionTitle>
			<Card className="py-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Site / Client</TableHead>
							<TableHead className="text-center">Assigned</TableHead>
							<TableHead className="text-center">Present</TableHead>
							<TableHead className="text-center">Absent</TableHead>
							<TableHead className="text-center">Absent %</TableHead>
							<TableHead className="text-center">Idle</TableHead>
							<TableHead>Timesheet</TableHead>
							<TableHead>Invoice Status</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{attendanceData.map((row) => (
							<TableRow key={row.site}>
								<TableCell className="font-medium">{row.site}</TableCell>
								<TableCell className="text-center">
									{row.totalAssigned}
								</TableCell>
								<TableCell className="text-center text-green-600">
									{row.present}
								</TableCell>
								<TableCell className="text-center text-red-500">
									{row.absent}
								</TableCell>
								<TableCell className="text-center">
									{row.absentPercentage}
								</TableCell>
								<TableCell className="text-center">
									{row.idleDeployed}
								</TableCell>
								<TableCell>
									<Badge
										variant={
											row.timesheet === "Done"
												? "default"
												: row.timesheet === "Partial"
													? "secondary"
													: "destructive"
										}
									>
										{row.timesheet}
									</Badge>
								</TableCell>
								<TableCell>
									<Badge
										variant={
											row.invoiceStatus === "Pending Approval"
												? "secondary"
												: row.invoiceStatus === "Not Started"
													? "outline"
													: row.invoiceStatus === "Overdue" ||
															row.invoiceStatus === "Blocked"
														? "destructive"
														: "default"
										}
									>
										{row.invoiceStatus}
									</Badge>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Card>
		</div>
	);
};

export default AnalyticsChartAndTable;

const attendanceData = [
	{
		site: "PINTU / PWA",
		totalAssigned: 1802,
		present: 1769,
		absent: 42,
		absentPercentage: "2.3%",
		idleDeployed: "-",
		timesheet: "Partial",
		invoiceStatus: "Pending Approval",
	},
	{
		site: "ARYAN",
		totalAssigned: 156,
		present: 148,
		absent: 8,
		absentPercentage: "5.1%",
		idleDeployed: "-",
		timesheet: "Partial",
		invoiceStatus: "Not Started",
	},
	{
		site: "ABC",
		totalAssigned: 245,
		present: 245,
		absent: 0,
		absentPercentage: "0%",
		idleDeployed: "-",
		timesheet: "Done",
		invoiceStatus: "Overdue",
	},
	{
		site: "AAA",
		totalAssigned: 13,
		present: 10,
		absent: 3,
		absentPercentage: "23%",
		idleDeployed: "-",
		timesheet: "Not Submitted",
		invoiceStatus: "Blocked",
	},
	{
		site: "Mind Stream",
		totalAssigned: 68,
		present: 68,
		absent: "-",
		absentPercentage: "-",
		idleDeployed: "-",
		timesheet: "Tracked",
		invoiceStatus: "-",
	},
];

const workforceTrend = [
	{ month: "Aug-25", active: 1935, idle: 1812 },
	{ month: "Sep-25", active: 1992, idle: 1838 },
	{ month: "Oct-25", active: 2028, idle: 1859 },
	{ month: "Nov-25", active: 2051, idle: 1868 },
	{ month: "Dec-25", active: 2075, idle: 1884 },
	{ month: "Jan-26", active: 2084, idle: 1892 },
];
