import { SectionTitle } from "@/components/system/SectionTitle";
import { Card } from "@/components/ui/card";

const SummaryCards = () => {
	return (
		<div>
			<SectionTitle>Mobilization Pipeline — Now</SectionTitle>
			<Card className="p-4">
				<div className="divide-y">
					{recruitmentPipeline.map((item) => (
						<div
							key={item.stage}
							className="flex items-center justify-between py-3"
						>
							<span className="text-sm text-muted-foreground">
								{item.stage}
							</span>

							<span className="font-medium text-sm">{item.count}</span>
						</div>
					))}
				</div>
			</Card>
			<SectionTitle>Mobilization Pipeline — Now</SectionTitle>
			<Card className="p-4">
				<div className="divide-y">
					{complianceMetrics.map((item) => (
						<div
							key={item.id}
							className="flex items-center justify-between py-3"
						>
							<span className="text-sm text-muted-foreground">
								{item.label}
							</span>

							<span className="font-medium text-sm">{item.value}</span>
						</div>
					))}
				</div>
			</Card>
		</div>
	);
};

export default SummaryCards;


type RecruitmentStage = {
  stage: string;
  count: number;
};

export const recruitmentPipeline: RecruitmentStage[] = [
  {
    stage: "Offer Accepted",
    count: 34,
  },
  {
    stage: "Docs Verified",
    count: 26,
  },
  {
    stage: "Visa / QID OK",
    count: 21,
  },
  {
    stage: "Inducted",
    count: 14,
  },
  {
    stage: "Gate Cleared",
    count: 9,
  },
  {
    stage: "On Site",
    count: 5,
  },
];

type ComplianceMetric = {
  id: string;
  label: string;
  value: number | string;
  status?: "success" | "warning" | "danger";
};

export const complianceMetrics: ComplianceMetric[] = [
  {
    id: "qidExpiring",
    label: "QID Expiring <30 days",
    value: 14,
    status: "warning",
  },
  {
    id: "passportExpiring",
    label: "PP Expiring <30 days",
    value: 6,
    status: "warning",
  },
  {
    id: "insurancePending",
    label: "Insurance Pending",
    value: 5,
    status: "danger",
  },
  {
    id: "gatePassMissing",
    label: "Gate Pass Missing",
    value: 6,
    status: "danger",
  },
  {
    id: "healthCardExpired",
    label: "Health Card Expired",
    value: 9,
    status: "danger",
  },
  {
    id: "wpsSubmitted",
    label: "WPS Submitted (Jan)",
    value: "68 employees",
    status: "success",
  },
];