import { SectionTitle } from "@/components/system/SectionTitle";
import { Card } from "@/components/ui/card";

const SummeryCards = () => {
	return (
		<>
			<div>
				<SectionTitle>Security Status</SectionTitle>

				<Card className="p-4">
					<div className="divide-y">
						{securityMetrics.map((item) => (
							<div
								key={item.title}
								className="flex items-center justify-between py-3"
							>
								<span className="text-sm text-muted-foreground">
									{item.title}
								</span>

								<span className="font-medium text-sm">{item.value}</span>
							</div>
						))}
					</div>
				</Card>
			</div>
			<div>
				<SectionTitle>Backup Status</SectionTitle>
                <Card className="p-4">
					<div className="divide-y">
						{backupMetrics.map((item) => (
							<div
								key={item.title}
								className="flex items-center justify-between py-3"
							>
								<span className="text-sm text-muted-foreground">
									{item.title}
								</span>

								<span className="font-medium text-sm">{item.value}</span>
							</div>
						))}
					</div>
				</Card>
			</div>
			<div>
				<SectionTitle>Warranty & Support</SectionTitle>
                <Card className="p-4">
					<div className="divide-y">
						{projectMetrics.map((item) => (
							<div
								key={item.title}
								className="flex items-center justify-between py-3"
							>
								<span className="text-sm text-muted-foreground">
									{item.title}
								</span>

								<span className="font-medium text-sm">{item.value}</span>
							</div>
						))}
					</div>
				</Card>
			</div>
		</>
	);
};

export default SummeryCards;

type SecurityMetric = {
	title: string;
	value: string;
	status?: "success" | "warning" | "info";
};

const securityMetrics: SecurityMetric[] = [
	{
		title: "Encryption at Rest",
		value: "AES-256",
		status: "success",
	},
	{
		title: "Encryption in Transit",
		value: "TLS 1.3",
		status: "success",
	},
	{
		title: "ISO 27001 Compliance",
		value: "Certified",
		status: "success",
	},
	{
		title: "Last Security Scan",
		value: "10-Feb-26",
		status: "info",
	},
	{
		title: "Failed Login Attempts (24h)",
		value: "4",
		status: "warning",
	},
	{
		title: "2FA Enabled Users",
		value: "48 / 72",
		status: "info",
	},
];

type BackupMetric = {
	title: string;
	value: string;
	status?: "success" | "warning" | "info";
};

const backupMetrics: BackupMetric[] = [
	{
		title: "Last Backup",
		value: "12-Feb-26 03:00",
		status: "info",
	},
	{
		title: "Backup Status",
		value: "Success",
		status: "success",
	},
	{
		title: "Retention Period",
		value: "90 days",
		status: "info",
	},
	{
		title: "Next Scheduled",
		value: "13-Feb-26 03:00",
		status: "info",
	},
];

type ProjectMetric = {
	title: string;
	value: string;
	status?: "success" | "warning" | "info";
};

const projectMetrics: ProjectMetric[] = [
	{
		title: "Go-Live Date",
		value: "01-Sep-25 (est.)",
		status: "info",
	},
	{
		title: "Warranty End",
		value: "28-Feb-26",
		status: "info",
	},
	{
		title: "Days Remaining",
		value: "127 days",
		status: "warning",
	},
	{
		title: "Annual Support Plan",
		value: "Active",
		status: "success",
	},
];
